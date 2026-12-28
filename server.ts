import express from 'express';
import type {NextFunction, Request, Response} from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 3000;

const publicDir = path.resolve(__dirname, 'public');
const distDir = path.resolve(__dirname, 'dist');

function resolveSafeMediaPath(requestPath: string): string | null {
  const cleanRel = decodeURIComponent(requestPath).replace(/^\/+/, '');
  if (!cleanRel || cleanRel.includes('..')) {
    return null;
  }

  const candidates = isProduction
    ? [path.resolve(distDir, cleanRel), path.resolve(publicDir, cleanRel)]
    : [path.resolve(publicDir, cleanRel), path.resolve(distDir, cleanRel)];

  for (const candidate of candidates) {
    const allowedRoot = candidate.startsWith(distDir) ? distDir : publicDir;
    if (!candidate.startsWith(allowedRoot + path.sep)) {
      continue;
    }
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }

  return null;
}

/**
 * Serves MP4 assets with explicit RFC 7233 HTTP byte-range support,
 * Accept-Ranges headers on HEAD/GET, and no-transform cache headers so
 * iOS Safari, Android browsers, and desktop clients can seek/stream reliably.
 */
function mediaRangeHandler(req: Request, res: Response, next: NextFunction): void {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next();
    return;
  }

  if (!req.path.toLowerCase().endsWith('.mp4')) {
    next();
    return;
  }

  let filePath: string | null = null;
  try {
    filePath = resolveSafeMediaPath(req.path);
  } catch {
    res.status(400).end();
    return;
  }

  if (!filePath) {
    next();
    return;
  }

  const stat = fs.statSync(filePath);
  const fileSize = stat.size;
  const etag = `W/"${fileSize}-${Math.floor(stat.mtimeMs)}"`;

  res.setHeader('Content-Type', 'video/mp4');
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'public, max-age=3600, no-transform');
  res.setHeader('ETag', etag);
  res.setHeader('Last-Modified', stat.mtime.toUTCString());
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const rangeHeader = req.headers.range;

  if (!rangeHeader) {
    res.status(200);
    res.setHeader('Content-Length', String(fileSize));
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) res.status(500).end();
      else res.end();
    });
    res.on('close', () => stream.destroy());
    stream.pipe(res);
    return;
  }

  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
  if (!match) {
    res.status(416);
    res.setHeader('Content-Range', `bytes */${fileSize}`);
    res.end();
    return;
  }

  const [, startStr, endStr] = match;
  let start = 0;
  let end = fileSize - 1;

  if (startStr === '' && endStr !== '') {
    const suffixLength = Number.parseInt(endStr, 10);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) {
      res.status(416).setHeader('Content-Range', `bytes */${fileSize}`).end();
      return;
    }
    start = Math.max(0, fileSize - suffixLength);
  } else if (startStr !== '') {
    start = Number.parseInt(startStr, 10);
    end = endStr !== '' ? Number.parseInt(endStr, 10) : fileSize - 1;
  }

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    start < 0 ||
    end >= fileSize ||
    start > end
  ) {
    res.status(416);
    res.setHeader('Content-Range', `bytes */${fileSize}`);
    res.end();
    return;
  }

  const chunkSize = end - start + 1;
  res.status(206);
  res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSize}`);
  res.setHeader('Content-Length', String(chunkSize));

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const stream = fs.createReadStream(filePath, {start, end});
  stream.on('error', () => {
    if (!res.headersSent) res.status(500).end();
    else res.end();
  });
  res.on('close', () => stream.destroy());
  stream.pipe(res);
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use(mediaRangeHandler);

  if (!isProduction) {
    app.use(express.static(publicDir));
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(distDir, {
        maxAge: '1h',
        setHeaders(res, servedPath) {
          if (servedPath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      }),
    );

    app.use(
      express.static(publicDir, {
        maxAge: '1h',
      }),
    );

    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
