/**
 * EDITABLE PORTFOLIO CONTENT
 * --------------------------
 * Update all text, image paths, video links, and contact details here
 * without touching any layout or component code.
 *
 * Adding your own files (for example via Claude Code):
 * 1. Place work folders inside /public/ (e.g. /public/portfolio/digital/...,
 *    /public/portfolio/outdoor/...).
 * 2. Update each project's `image` path below to match
 *    (e.g. "/portfolio/digital/01.jpg").
 * 3. Multiple items automatically arrange in a 4-tile-per-row grid on desktop.
 * 4. For Films, place MP4 files in /public/ and set `videoSrc` (e.g. "/assets/aistudio/film.mp4").
 */

export interface ImageProject {
  id: string;
  title: string;
  /** Path to image (e.g. "/portfolio/digital/01.jpg"). Leave empty for styled placeholder frame. */
  image?: string;
  alt: string;
  /** Aspect ratio hint for responsive framing */
  aspectRatio?: '4/3' | '16/9' | '1/1' | '4/5' | '3/4' | '2/3' | '5/2' | '3/1';
  /** Image fit behavior inside frame (defaults to cover; contain recommended for full-page print layouts) */
  fit?: 'cover' | 'contain';
  /** Optional display framing hint for Digital assets */
  device?: 'phone' | 'banner';
  isPlaceholder?: boolean;
}

export interface CampaignGroup {
  id: string;
  title: string;
  projects: ImageProject[];
}

export interface FilmProject {
  id: string;
  title: string;
  /** Path to local MP4 video file (e.g. "/assets/aistudio/film.mp4") */
  videoSrc: string;
  /** Optional static poster image shown before playback */
  posterImage?: string;
  alt: string;
  /** Optional display duration fallback (auto-detected from video metadata when omitted) */
  duration?: string;
}

export const siteContent = {
  director: {
    name: 'Madhurenu Datta',
    title: 'Creative Director',
    logoImageSrc: '/assets/aistudio/Logo.JPG_dd599b4b.webp',
    logoAlt: 'Madhurenu Datta personal mark',
  },

  sections: {
    films: {
      id: 'films',
      /** "Lap" numbering appears only in section headings */
      heading: 'Lap 1 · Films',
      projects: [
        {
          id: 'film-01',
          title: "1. Doritos Sizzlin' Hot — Chips Nahi Fire",
          videoSrc: '/assets/aistudio/1._Doritos_Sizzlin__Hot_-_Chips_Nahi_Fire_a7ad38cd.mp4',
          alt: "Doritos Sizzlin' Hot film featuring Kartik Aaryan and Rohit Shetty on a wintry film set where chips ignite on camera",
        },
        {
          id: 'film-02',
          title: '2. Ratan Tata — Way of Life',
          videoSrc: '/assets/aistudio/2__1__755f32b2.mp4',
          alt: 'Monochrome archival tribute film celebrating Ratan N. Tata and his legacy of proving the impossible possible',
        },
        {
          id: 'film-03',
          title: '3. Spotify Podcast — Bites of Trivia',
          videoSrc: '/assets/aistudio/3._Spotify_Podcast_-_Bites_Of_Trivia_77255611.mp4',
          alt: 'Spotify Podcast film featuring two brothers on a balcony sharing trivia about female mosquitoes',
        },
        {
          id: 'film-04',
          title: '4. Spotify Podcast — Scientific All-Nighter',
          videoSrc: '/assets/aistudio/4._Spotify_Podcast_-_Scientific_All_Nighter_a8e34685.mp4',
          alt: 'Spotify Podcast film featuring two brothers debating sleeping versus studying all night before exams',
        },
        {
          id: 'film-05',
          title: '5. Spotify Podcast — Shopping Fund Analysis',
          videoSrc: '/assets/aistudio/5._Spotify_Podcast_-_Shopping_Fund_Analysis_74f7867f.mp4',
          alt: 'Spotify Podcast film featuring two brothers comparing mutual fund analysis to picking clothes from a wardrobe shelf',
        },
        {
          id: 'film-07',
          title: '7. Tata Tea Gold — Finicky Bengalis',
          videoSrc: '/assets/aistudio/7._Tata_Tea_Gold_-_Finicky_Bengalis_42bc80e4.mp4',
          alt: 'Tata Tea Gold film celebrating discerning Bengali food connoisseurs from street snacks to tea',
        },
        {
          id: 'film-08',
          title: '8. Tata CLiQ — Friendzoned',
          videoSrc: '/assets/aistudio/8_93cbf93c.mp4',
          alt: 'Tata CLiQ 10/10 film about a friend who comfortably tags along as the third wheel on a couple’s dates, celebrated as a gift',
        },
        {
          id: 'film-09',
          title: '9. Tata CLiQ — Graduation',
          videoSrc: '/assets/aistudio/9._Tata_CLiQ_-_Graduation_a6eada6a.mp4',
          alt: 'Tata CLiQ 10/10 film about a father studying physics formulas alongside his daughter to help her graduate',
        },
        {
          id: 'film-10',
          title: '10. Tata CLiQ — Neighbour',
          videoSrc: '/assets/aistudio/10_20b882e3.mp4',
          alt: 'Tata CLiQ 10/10 film featuring a split-level house where an upstairs neighbour cares for a young man downstairs like a mom',
        },
        {
          id: 'film-11',
          title: '11. SBI Life — Himmat Waali Seeti (D-Cut)',
          videoSrc: '/assets/aistudio/11_3f64f084.mp4',
          alt: 'SBI Life Himmat Waali Seeti film about a daughter learning to whistle loudly to cheer on her father performing stand-up comedy',
        },
        {
          id: 'film-12',
          title: '12. Bajaj Avenger — Fly Away ft. Easy Wanderlings',
          videoSrc: '/assets/aistudio/12_a51b7261.mp4',
          alt: 'Bajaj Avenger FLG Rides film following indie band Easy Wanderlings on a ride from Guwahati to Cherrapunji inspiring their song Fly Away',
        },
        {
          id: 'film-13',
          title: '13. Intel — Sending Sir',
          videoSrc: '/assets/aistudio/13._Intel_-_Sending_Sir_d78ba352.mp4',
          alt: 'Intel Core 8th Gen film about an employee struggling with an old laptop while his boss waits for the GST report',
        },
        {
          id: 'film-14',
          title: '14. Tata CLiQ — #CLiQThisSummer (AC)',
          videoSrc: '/assets/aistudio/14.Tata_CLiQ_-_CLiQThisSummer__AC_89dc6e0e.mp4',
          alt: 'Tata CLiQ summer campaign film featuring Twinkle Khanna and Karan Johar bantering about convertible ACs',
        },
        {
          id: 'film-15',
          title: '15. Tata CLiQ — #CLiQThisSummer (Florals)',
          videoSrc: '/assets/aistudio/15._Tata_CLiQ_-_CLiQThisSummer__Florals_994cd7a5.mp4',
          alt: 'Tata CLiQ summer campaign film featuring Twinkle Khanna and Karan Johar talking about florals',
        },
        {
          id: 'film-16',
          title: '16. Tata CLiQ — #CLiQThisSummer (Red)',
          videoSrc: '/assets/aistudio/16._Tata_CLiQ_-_CLiQThisSummer__Red_a0298887.mp4',
          alt: 'Tata CLiQ summer campaign film featuring Twinkle Khanna and Karan Johar in a red wardrobe',
        },
        {
          id: 'film-17',
          title: '17. Tata CLiQ — #CLiQThisSummer (Refrigerators)',
          videoSrc: '/assets/aistudio/17._Tata_CLiQ_-_CLiQThisSummer_Refrigerators_7fdb1004.mp4',
          alt: 'Tata CLiQ summer campaign film featuring Twinkle Khanna and Karan Johar bantering about multi-door refrigerators',
        },
        {
          id: 'film-18',
          title: "18. Tata CLiQ — Children's Day 2019",
          videoSrc: '/assets/aistudio/18._Tata_CLiQ_-_Children_s_Day_2019_df1e41f1.mp4',
          alt: "Tata CLiQ Children's Day film surprising adults with a Box of Nostalgia filled with childhood memories",
        },
      ] satisfies FilmProject[],
    },

    collaborative: {
      id: 'collaborative',
      heading: 'Lap 2 · Collaborative',
      projects: [
        {
          id: 'collab-01',
          title: '1. Saffola Masala Oats — Shaam Wali Laalach',
          videoSrc: '/assets/aistudio/1._Saffola_Masala_Oats_-_Shaam_Wali_Laalach_ecc23276.mp4',
          alt: 'Saffola Masala Oats film about satisfying evening snack cravings with a full bowl of masala oats',
        },
        {
          id: 'collab-03',
          title: '3. Rasna — Pyarelal Ke Bachpan Ka Pyar',
          videoSrc: '/assets/aistudio/3._Rasna_-_Pyarelal_Ke_Bchpan_Ka_Pyar_bf47193a.mp4',
          alt: 'Rasna film following Pyarelal from childhood to old age as he reunites with his lifelong love over a glass of Rasna',
        },
        {
          id: 'collab-04',
          title: '4. Spotify — Traffic Ki Dhun',
          videoSrc: '/assets/aistudio/4._Spotify_-_Traffic_Ki_Dhun_92209e8b.mp4',
          alt: 'Spotify film where two drivers arguing in traffic are set to Badtameez Dil while a passenger listens happily',
        },
        {
          id: 'collab-05',
          title: '5. Spotify — Breaking New Hits',
          videoSrc: '/assets/aistudio/5._Spotify_-_Breaking_New_Hits_c6e4d153.mp4',
          alt: 'Spotify film where a noisy living-room TV news debate syncs to Mere Gully Mein',
        },
        {
          id: 'collab-06a',
          title: '6. Spotify — Break-up Beats',
          videoSrc: '/assets/aistudio/6._Spotify_-_Break-up_Beats_e4d77e60.mp4',
          alt: 'Spotify film about a heartbroken roommate whose mood flips when Bachna Ae Haseeno starts playing',
        },
        {
          id: 'collab-06b',
          title: '6. Spotify — Shopping Mode On',
          videoSrc: '/assets/aistudio/6._Spotify_-_Shopping_Mode_On_3c88056e.mp4',
          alt: 'Spotify film set in a saree shop where bargaining syncs to Oo Antava while a shopper wears headphones',
        },
        {
          id: 'collab-07',
          title: '7. Spotify — Sabzi Mandi Sync',
          videoSrc: '/assets/aistudio/7._Spotify_-_Sabzi_Mandi_Sync_399370a1.mp4',
          alt: 'Spotify film set in a vegetable market where bargaining syncs to Bijlee Bijlee',
        },
        {
          id: 'collab-08',
          title: '8. Spotify — Feels Like a Party',
          videoSrc: '/assets/aistudio/8._Spotify_-_Feels_Like_A_Party_991aedcb.mp4',
          alt: 'Spotify film about two guests turning an awkward house party lively with The Punjaabban Song',
        },
        {
          id: 'collab-09',
          title: '9. Spotify — Love at First Listen',
          videoSrc: '/assets/aistudio/9._Spotify_-_Love_At_First_Listen_7eac9413.mp4',
          alt: 'Spotify film about a rainy car commute that turns charming when Chaand Baaliyan plays',
        },
      ] satisfies FilmProject[],
    },

    digital: {
      id: 'digital',
      heading: 'Lap 3 · Digital',
      carousels: [
        {
          id: 'digital-carousel-01',
          title: '1. Independence Power Up — Classes · Coaching · Tennis',
          projects: [
            {
              id: 'digital-c1-a',
              title: '1a · Classes · Coaching · Tennis',
              image: '/assets/aistudio/1a_65262e89.webp',
              alt: 'Independence Power Up carousel slide 1a showing a student running toward a school bus with headline Classes Coaching Tennis',
              aspectRatio: '4/5',
              fit: 'contain',
            },
            {
              id: 'digital-c1-b',
              title: "1b · It's Time to Unleash the Power of 3",
              image: '/assets/aistudio/1b_a171e9bf.webp',
              alt: "Independence Power Up carousel slide 1b reading It's Time to Unleash the Power of 3",
              aspectRatio: '4/5',
              fit: 'contain',
            },
            {
              id: 'digital-c1-c',
              title: '1c · Protein · Milk · Glucose',
              image: '/assets/aistudio/1c_a197e045.webp',
              alt: 'Independence Power Up carousel slide 1c showcasing Protein, Milk, Glucose and the Ajith Kumar pack',
              aspectRatio: '4/5',
              fit: 'contain',
            },
          ],
        },
        {
          id: 'digital-carousel-02',
          title: '2. Independence Power Up — Chores · Dance Class · Cooking',
          projects: [
            {
              id: 'digital-c2-a',
              title: '2a · Chores · Dance Class · Cooking',
              image: '/assets/aistudio/2a_d3ab0ae2.webp',
              alt: 'Independence Power Up carousel slide 2a showing a woman hurrying through kitchen chores with headline Chores Dance Class Cooking',
              aspectRatio: '4/5',
              fit: 'contain',
            },
            {
              id: 'digital-c2-b',
              title: "2b · It's Time to Unleash the Power of 3",
              image: '/assets/aistudio/2b_1f6b4ff4.webp',
              alt: "Independence Power Up carousel slide 2b reading It's Time to Unleash the Power of 3",
              aspectRatio: '4/5',
              fit: 'contain',
            },
            {
              id: 'digital-c2-c',
              title: '2c · Protein · Milk · Glucose',
              image: '/assets/aistudio/2c_fd15027f.webp',
              alt: 'Independence Power Up carousel slide 2c featuring Protein, Milk, Glucose and the biscuit pack',
              aspectRatio: '4/5',
              fit: 'contain',
            },
          ],
        },
        {
          id: 'digital-carousel-03',
          title: '3. Independence Power Up — Open to Work',
          projects: [
            {
              id: 'digital-c3-a',
              title: '3a · Regular Biscuit Profile',
              image: '/assets/aistudio/3a_2800329e.webp',
              alt: 'Independence Power Up carousel slide 3a showing a parody LinkedIn profile for Regular Biscuit marked Open to Work',
              aspectRatio: '4/5',
              fit: 'contain',
            },
            {
              id: 'digital-c3-b',
              title: '3b · Career Upgrade Found',
              image: '/assets/aistudio/3b_61262742.webp',
              alt: 'Independence Power Up carousel slide 3b showing a LinkedIn post reading Career upgrade found with the Power Up pack',
              aspectRatio: '4/5',
              fit: 'contain',
            },
          ],
        },
        {
          id: 'digital-carousel-05',
          title: '5. Independence Power Up — Gear Up for the Next One',
          projects: [
            {
              id: 'digital-c5-a',
              title: '5a · Finished an Assignment?',
              image: '/assets/aistudio/5a_0d5f06d9.webp',
              alt: 'Independence Power Up carousel slide 5a showing a student reading Finished an assignment? Gear up for the next one with Power Up',
              aspectRatio: '4/5',
              fit: 'contain',
            },
            {
              id: 'digital-c5-b',
              title: '5b · Finished Revising One Subject?',
              image: '/assets/aistudio/5b_a7faa6a3.webp',
              alt: 'Independence Power Up carousel slide 5b showing a student reading Finished revising one subject? Power Up for the next one',
              aspectRatio: '4/5',
              fit: 'contain',
            },
            {
              id: 'digital-c5-c',
              title: '5c · Finished Football Practice?',
              image: '/assets/aistudio/5c_29138081.webp',
              alt: 'Independence Power Up carousel slide 5c showing a footballer reading Finished football practice? Power Up for the next match',
              aspectRatio: '4/5',
              fit: 'contain',
            },
          ],
        },
        {
          id: 'digital-carousel-06',
          title: '6. Independence Power Up — 9 to 5 · 5 to 9',
          projects: [
            {
              id: 'digital-c6-a',
              title: '6a · Win From 9 to 5',
              image: '/assets/aistudio/6a_80082caa.webp',
              alt: 'Independence Power Up carousel slide 6a showing a professional at a laptop with headline Win from 9 to 5',
              aspectRatio: '4/5',
              fit: 'contain',
            },
            {
              id: 'digital-c6-b',
              title: '6b · Play From 5 to 9',
              image: '/assets/aistudio/6b_d9b75182.webp',
              alt: 'Independence Power Up carousel slide 6b showing a footballer in motion with headline Play from 5 to 9. Power Up through it all',
              aspectRatio: '4/5',
              fit: 'contain',
            },
          ],
        },
      ] satisfies CampaignGroup[],
      reels: [
        {
          id: 'digital-reel-01',
          title: '1. Independence Power Up — Power Up Modes',
          videoSrc: '/assets/aistudio/1__1__629abc36.mp4',
          posterImage: '/assets/aistudio/poster_reel_1.webp',
          duration: '00:07',
          alt: 'Vertical reel flipping through Monday Mode, Deadline Mode, Exam Mode, All-Nighter Mode, Presentation Mode, Adventure Mode, Multitasking Mode, Overtime Mode, and Early Morning Mode with Independence Power Up biscuits',
        },
        {
          id: 'digital-reel-07',
          title: '7. Independence Power Up — 404 System Upgrade',
          videoSrc: '/assets/aistudio/7_f8ad840f.mp4',
          posterImage: '/assets/aistudio/poster_reel_7.webp',
          duration: '00:21',
          alt: 'Vertical reel scanning an ordinary biscuit that triggers Error 404 Protein and Milk Not Found before upgrading into Independence Power Up with Protein, Milk, and Glucose',
        },
        {
          id: 'digital-reel-08',
          title: '8. Independence Power Up — Power Up Group',
          videoSrc: '/assets/aistudio/8_be6256cc.mp4',
          posterImage: '/assets/aistudio/poster_reel_8.webp',
          duration: '00:09',
          alt: 'Vertical mobile reel showing a WhatsApp Power Up group adding Milk, Protein, and Glucose while Ordinary biscuit leaves, revealing Independence Power Up biscuits',
        },
        {
          id: 'digital-reel-oreo-lick',
          title: 'Oreo Double Stuf — Quadruple Lick',
          videoSrc: '/assets/aistudio/3_b4e63596.mp4',
          posterImage: '/assets/aistudio/poster_reel_oreo.webp',
          duration: '00:10',
          alt: 'Vertical Oreo Double Stuf reel showing a girl eating Double Stuf Oreos as Lick text pops up four times above the pack',
        },
        {
          id: 'digital-reel-toothsi-smile',
          title: 'Toothsi by MakeO — 0.13 Seconds',
          videoSrc: '/assets/aistudio/2_b2203ed4.mp4',
          posterImage: '/assets/aistudio/poster_reel_toothsi.webp',
          duration: '01:33',
          alt: 'Vertical Toothsi by MakeO reel highlighting that people judge a smile in 0.13 seconds and showcasing invisible aligners',
        },
        {
          id: 'digital-reel-nippon-delulu',
          title: 'Nippon India Mutual Fund — Less Delulu 2027',
          videoSrc: '/assets/aistudio/Nippon_New_Year_Video_Revised_d35695d8.mp4',
          posterImage: '/assets/aistudio/poster_reel_nippon_delulu.webp',
          duration: '01:04',
          alt: 'Vertical #InvestBae reel for Nippon India Mutual Fund featuring an AI chatbot answering saving and wishlist questions to encourage 2027 financial planning',
        },
        {
          id: 'digital-reel-nippon-wrap',
          title: 'Nippon India Mutual Fund — Financial Wrapped',
          videoSrc: '/assets/aistudio/Nipoon_Short_copy_Spotify_Wrap_161226__1__6e84f48c.mp4',
          posterImage: '/assets/aistudio/poster_reel_nippon_wrap.webp',
          duration: '00:50',
          alt: 'Vertical #InvestBae reel for Nippon India Mutual Fund styled as a year-in-review wrap recapping 2026 money habits and 2027 financial planning',
        },
        {
          id: 'digital-reel-nippon-xmas',
          title: 'Nippon India Mutual Fund — Christmas Investors',
          videoSrc: '/assets/aistudio/8_3823ea9d.mp4',
          posterImage: '/assets/aistudio/poster_reel_nippon_xmas.webp',
          duration: '00:55',
          alt: 'Vertical #InvestBae reel for Nippon India Mutual Fund imagining four Christmas characters as investor personalities',
        },
      ] satisfies FilmProject[],
      projects: [
        {
          id: 'digital-post-04',
          title: '4. Independence Power Up — Power of 3 Prompt',
          image: '/assets/aistudio/4_5e0a4bbb.webp',
          alt: 'Independence Power Up social post structured as an AI chat answering No, this is the only biscuit with the power of 3',
          aspectRatio: '4/5',
          fit: 'contain',
        },
        {
          id: 'digital-01',
          title: 'MakeO Skinnsi — Summer Glow',
          image: '/assets/aistudio/T__2__4a97b670.webp',
          alt: 'MakeO formerly Skinnsi digital ad reading Get a glow that survives the summer heat',
          aspectRatio: '4/5',
          fit: 'contain',
        },
        {
          id: 'digital-02',
          title: 'Toothsi — Easter Bunny Teeth',
          image: '/assets/aistudio/T__3__d48bd679.webp',
          alt: 'Toothsi by MakeO Easter digital ad reading This Easter, get rid of your bunny teeth',
          aspectRatio: '4/5',
          fit: 'contain',
        },
        {
          id: 'digital-03',
          title: 'MakeO Skinnsi — Monsoon Glow',
          image: '/assets/aistudio/T__4__740fc5e3.webp',
          alt: 'MakeO Skinnsi monsoon digital banner reading A glow that survives monsoon make-up meltdown',
          aspectRatio: '5/2',
          fit: 'cover',
          device: 'banner',
        },
        {
          id: 'digital-04',
          title: 'Toothsi — Monsoon Smile',
          image: '/assets/aistudio/T__5__0ded3adb.webp',
          alt: "Toothsi by MakeO monsoon digital banner reading Wear a smile which the rain can't ruin",
          aspectRatio: '5/2',
          fit: 'cover',
          device: 'banner',
        },
        {
          id: 'digital-05',
          title: 'Toothsi — Summer Smile',
          image: '/assets/aistudio/T__6__54c97ec0.webp',
          alt: 'Toothsi by MakeO summer digital banner reading Flaunt a smile that outshines the summer sun',
          aspectRatio: '5/2',
          fit: 'cover',
          device: 'banner',
        },
        {
          id: 'digital-06',
          title: 'MakeO Skinnsi — Glowing First Impression',
          image: '/assets/aistudio/T__7__11174e60.webp',
          alt: 'MakeO Skinnsi digital banner reading Leave a glowing first impression',
          aspectRatio: '3/1',
          fit: 'cover',
          device: 'banner',
        },
        {
          id: 'digital-07',
          title: 'Toothsi — First Impression Smile',
          image: '/assets/aistudio/T__8__99101ecb.webp',
          alt: 'Toothsi by MakeO digital banner reading A great smile sets the first impression right',
          aspectRatio: '3/1',
          fit: 'cover',
          device: 'banner',
        },
      ] satisfies ImageProject[],
    },

    print: {
      id: 'print',
      heading: 'Lap 4 · Print',
      projects: [
        {
          id: 'print-01',
          title: "McDonald's — Scrapes & Bruises",
          image: '/assets/aistudio/a_e3256c7e.webp',
          alt: "McDonald's print advertisement titled Here's to Scrapes and Bruises featuring a child dribbling a basketball",
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-02',
          title: 'Joyville — Colour Therapy',
          image: '/assets/aistudio/b_896a6958.webp',
          alt: 'Joyville Gurugram print advertisement titled We call it Colour Therapy with illustrated floral circles',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-03',
          title: 'Joyville — Topaz Therapy',
          image: '/assets/aistudio/c_be6ae079.webp',
          alt: 'Joyville Gurugram print advertisement titled We call it Topaz Therapy with yellow floral illustration',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-04',
          title: 'Joyville — Coral Therapy',
          image: '/assets/aistudio/d_24581992.webp',
          alt: 'Joyville Gurugram print advertisement titled We call it Coral Therapy with coral floral illustration',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-05',
          title: 'Joyville — Sapphire Therapy',
          image: '/assets/aistudio/e_61f52aa8.webp',
          alt: 'Joyville Gurugram print advertisement titled We call it Sapphire Therapy with blue pool illustration',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-06',
          title: 'SBI Life — Aadhe Ka Vaada',
          image: '/assets/aistudio/f_36e04506.webp',
          alt: 'SBI Life Insurance print advertisement titled Aadhe Ka Vaada on a blue backdrop',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-07',
          title: 'Jio × Netflix — WiFi Password',
          image: '/assets/aistudio/g_76ff0a98.webp',
          alt: 'Jio and Netflix print advertisement featuring a couple with headline about WiFi password',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-08',
          title: 'Jio × Netflix — Guilty Account',
          image: '/assets/aistudio/h_439cf1ce.webp',
          alt: 'Jio and Netflix print advertisement about waiting for a friend to share their Netflix account',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-09',
          title: 'Jio × Netflix — Money Heist',
          image: '/assets/aistudio/i_c2d0811d.webp',
          alt: 'Jio and Netflix Money Heist themed print advertisement',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-10',
          title: 'Jio × Netflix — Stranger Things',
          image: '/assets/aistudio/j_36b4766e.webp',
          alt: 'Jio and Netflix Stranger Things themed print advertisement',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-11',
          title: 'Jio × Netflix — Ghost Stories',
          image: '/assets/aistudio/k_526eb3df.webp',
          alt: 'Jio and Netflix Ghost Stories themed print advertisement',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-12',
          title: 'Tata CLiQ — Friendzoned (10/10)',
          image: '/assets/aistudio/i__6__05a53fac.webp',
          alt: 'Tata CLiQ 10/10 print advertisement titled Someone who is comfortable being friendzoned is a gift',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-13',
          title: 'Tata CLiQ — Neighbour (10/10)',
          image: '/assets/aistudio/i__5__60634425.webp',
          alt: 'Tata CLiQ 10/10 print advertisement titled Neighbour who adores you like a mom is a gift',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-14',
          title: 'Tata CLiQ — Dad Studied Irodov',
          image: '/assets/aistudio/i__3__4b742b78.webp',
          alt: 'Tata CLiQ 10/10 print advertisement titled Dad who has studied Irodov again with you is a gift',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-15',
          title: 'Tata CLiQ — Neighbour Press Plate',
          image: '/assets/aistudio/i__4__183f858f.webp',
          alt: 'Tata CLiQ 10/10 3x2 press artwork for Neighbour who adores you like a mom',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-16',
          title: 'Volkswagen — Polo to Ameo',
          image: '/assets/aistudio/o__1__7446e6c0.webp',
          alt: 'Volkswagen print advertisement comparing Polo and Ameo with headline Upgrade from the Polo to an Ameo',
          aspectRatio: '1/1',
          fit: 'contain',
        },
        {
          id: 'print-17',
          title: 'Volkswagen — Vento Exchange',
          image: '/assets/aistudio/o__2__c566d96b.webp',
          alt: 'Volkswagen Vento print advertisement titled The Volkswagen Vento makes your old car look better',
          aspectRatio: '1/1',
          fit: 'contain',
        },
      ] satisfies ImageProject[],
    },

    proactive: {
      id: 'proactive',
      heading: 'Lap 5 · ProActive',
      campaigns: [
        {
          id: 'sun-pharma-doctors-day',
          title: "Sun Pharma — National Doctor's Day",
          projects: [
            {
              id: 'proactive-sp-01',
              title: '01 · Title Slide',
              image: '/assets/aistudio/Slide1_64bc5094.webp',
              alt: "Sun Pharma National Doctor's Day case study title slide",
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-02',
              title: '02 · Newspaper Innovation',
              image: '/assets/aistudio/Slide2_43a9ea8e.webp',
              alt: "Section divider slide for Sun Pharma Newspaper Innovation",
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-03',
              title: '03 · Front Page Edition',
              image: '/assets/aistudio/Slide3_019b321e.webp',
              alt: "The Times of India front page rendered in doctor's handwriting",
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-04',
              title: '04 · Back Page Reveal',
              image: '/assets/aistudio/Slide4_cab77c58.webp',
              alt: 'Sun Pharma back page print advertisement thanking doctors for saving 1.5 million lives every year',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-05',
              title: '05 · ePaper Edition',
              image: '/assets/aistudio/Slide5_5935bcb7.webp',
              alt: 'Mobile ePaper mockups showing the handwritten front page and back page reveal',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-06',
              title: '06 · Website Interface',
              image: '/assets/aistudio/Slide6_231c9332.webp',
              alt: 'Section divider slide for Sun Pharma Website Interface',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-07',
              title: '07 · Sunkalp Pledge Site',
              image: '/assets/aistudio/Slide7_d110bbe5.webp',
              alt: "Sunkalp National Doctor's Day Pledge website interface",
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-08',
              title: '08 · Outdoor Innovation',
              image: '/assets/aistudio/Slide8_8b1c0bcb.webp',
              alt: 'Section divider slide for Sun Pharma Outdoor Innovation',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-09',
              title: "09 · World's First Unreadable Outdoor",
              image: '/assets/aistudio/Slide9_189a3076.webp',
              alt: "Concept slide for World's First Unreadable Outdoor with QR scan prompt",
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-10',
              title: '10 · Handwritten Billboard',
              image: '/assets/aistudio/Slide10_e137edff.webp',
              alt: 'Outdoor billboard mockup featuring unreadable handwritten message',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-11',
              title: '11 · Scan to Decode',
              image: '/assets/aistudio/Slide11_72e817f6.webp',
              alt: 'Smartphone scanning the handwritten billboard to reveal the decoded Sun Pharma ad',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-sp-12',
              title: '12 · Closing Slide',
              image: '/assets/aistudio/Slide12_45e40312.webp',
              alt: "Sun Pharma National Doctor's Day closing thank you slide",
              aspectRatio: '16/9',
            },
          ],
        },
        {
          id: 'pepsodent-the-abduction',
          title: 'Pepsodent — The Abduction',
          projects: [
            {
              id: 'proactive-wohd-01',
              title: '01 · Title Slide',
              image: '/assets/aistudio/WOHD_1_1fb02c57.webp',
              alt: 'Pepsodent The Abduction World Oral Health Day title slide',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-wohd-02',
              title: '02 · Preamble',
              image: '/assets/aistudio/WOHD_2_0f666ff3.webp',
              alt: 'Preamble slide referencing a real incident where a student faked a kidnapping to skip the dentist',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-wohd-03',
              title: '03 · Press Clippings',
              image: '/assets/aistudio/WOHD_3_3e758038.webp',
              alt: 'Collage of international news headlines covering the incident',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-wohd-04',
              title: '04 · Storyboard — Part 1',
              image: '/assets/aistudio/WOHD_4_b3ba07b3.webp',
              alt: 'Film storyboard part 1 showing the school setting and staged abduction',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-wohd-05',
              title: '05 · Storyboard — Part 2',
              image: '/assets/aistudio/WOHD_5_e09f9a98.webp',
              alt: 'Film storyboard part 2 showing parents arriving and police search',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-wohd-06',
              title: '06 · Reveal & Closing Supers',
              image: '/assets/aistudio/WOHD_6_7d9fc59d.webp',
              alt: 'Final reveal slide promoting free WhatsApp oral check-ups for World Oral Health Day',
              aspectRatio: '16/9',
            },
          ],
        },
        {
          id: 'voice-it-out',
          title: 'Voice It Out',
          projects: [
            {
              id: 'proactive-vio-01',
              title: '01 · Concept Slide',
              image: '/assets/aistudio/Voice_It_Out_f3100d7d.webp',
              alt: 'Voice It Out mental health voice-analysis app concept slide with press clippings',
              aspectRatio: '16/9',
            },
          ],
        },
        {
          id: 'save-the-green',
          title: 'Spotify — Save The Green',
          projects: [
            {
              id: 'proactive-stg-01',
              title: '01 · Amazon Deforestation',
              image: '/assets/aistudio/Save_the_green-01_ace4cfe9.webp',
              alt: "Slide highlighting Brazil's Amazon rainforest deforestation soaring 22 percent in a year",
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-02',
              title: '02 · India Forest Loss',
              image: '/assets/aistudio/Save_the_green-02_db1415ef.webp',
              alt: 'Slide stating India has diverted 1.5 million hectares of forest land since 1980',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-03',
              title: '03 · Global Deforestation',
              image: '/assets/aistudio/Save_the_green-03_3be1ad03.webp',
              alt: 'Slide noting ten million hectares are deforested globally every year',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-04',
              title: '04 · Protests Without Results',
              image: '/assets/aistudio/Save_the_green-04_1629b806.webp',
              alt: 'Slide showing protests against deforestation with no visible results',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-05',
              title: '05 · Not Taken Personally',
              image: '/assets/aistudio/Save_the_green-05_e7fa8162.webp',
              alt: "Slide reading Because we haven't taken this problem personally yet",
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-06',
              title: '06 · Spotify Takes It Up',
              image: '/assets/aistudio/Save_the_green-06_27097b18.webp',
              alt: 'Spotify green logo with leaves introducing music as a personal way to reach youth',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-07',
              title: '07 · Justin Bieber Pledge',
              image: '/assets/aistudio/Save_the_green-07_20e1447b.webp',
              alt: 'Slide announcing Justin Bieber pledging to delete one second from Stay for every tree lost',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-08',
              title: '08 · Stay — 3:53 (6 Trees)',
              image: '/assets/aistudio/Save_the_green-08_6014d721.webp',
              alt: 'Spotify interface showing Stay by Justin Bieber at full 3:53 length with six tree icons',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-09',
              title: '09 · Stay — 3:30 (5 Trees)',
              image: '/assets/aistudio/Save_the_green-09_0689a2bf.webp',
              alt: 'Spotify interface showing Stay trimmed to 3:30 with one tree stump and five trees',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-10',
              title: '10 · Stay — 2:54 (3 Trees)',
              image: '/assets/aistudio/Save_the_green-10_cf181119.webp',
              alt: 'Spotify interface showing Stay trimmed to 2:54 with three stumps and three trees',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-11',
              title: '11 · Beliebers Movement',
              image: '/assets/aistudio/Save_the_green-11_c3a65823.webp',
              alt: 'Crowd marching with climate signs as Beliebers start a community movement',
              aspectRatio: '16/9',
            },
            {
              id: 'proactive-stg-12',
              title: '12 · Artists Join the Pledge',
              image: '/assets/aistudio/Save_the_green-12_af30c811.webp',
              alt: 'Four phones showing Justin Bieber, Dua Lipa, Doja Cat, and Taylor Swift joining the pledge',
              aspectRatio: '16/9',
            },
          ],
        },
      ] satisfies CampaignGroup[],
    },

    contact: {
      id: 'contact',
      heading: 'Contact',
      email: 'madhurenu@gmail.com',
      phone: '+91 98363 14896',
    },
  },
} as const;
