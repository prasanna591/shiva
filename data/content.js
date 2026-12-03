import { withBasePath } from '../lib/assets'

// -------------------------------------------------------
// Preserved existing agency data (SHIVA) — never removed
// -------------------------------------------------------

const WORK_ITEMS_SOURCE = [
  { id: 1, title: 'Brand Film 01', category: 'Content Shoot', video: '/videos/compressed/6D8D7842-4C9C-4755-96A9-25EA524AAF2A.mp4', poster: '/videos/compressed/6D8D7842-4C9C-4755-96A9-25EA524AAF2A.webp' },
  { id: 2, title: 'Brand Film 02', category: 'Video Editing', video: '/videos/compressed/9C32C3CC-39D1-40D4-BCDC-2C577FAABE47.mp4', poster: '/videos/compressed/9C32C3CC-39D1-40D4-BCDC-2C577FAABE47.webp' },
  { id: 3, title: 'Client Reel 01', category: 'Social Media Management', video: '/videos/compressed/64C59D8A-C224-4024-91EE-1DDD75961E81.mp4', poster: '/videos/compressed/64C59D8A-C224-4024-91EE-1DDD75961E81.webp' },
  { id: 4, title: 'Client Reel 02', category: 'Content Shoot', video: '/videos/compressed/71B3A31E-73F8-4ECA-B81A-0607F85317D6.mp4', poster: '/videos/compressed/71B3A31E-73F8-4ECA-B81A-0607F85317D6.webp' },
  { id: 5, title: 'Product Edit 01', category: 'Video Editing', video: '/videos/compressed/2924EE31-99E4-4D22-9627-A49F5085218E.mp4', poster: '/videos/compressed/2924EE31-99E4-4D22-9627-A49F5085218E.webp' },
  { id: 6, title: 'Campaign Edit', category: 'Social Media Management', video: '/videos/compressed/79561ACF-7599-4B1D-A85F-804EF58BDA3F.mp4', poster: '/videos/compressed/79561ACF-7599-4B1D-A85F-804EF58BDA3F.webp' },
  { id: 7, title: 'Recent Shoot 01', category: 'Content Shoot', video: '/videos/compressed/copy_0F81FB2F-102F-4214-97D4-1DC003534AFF.mp4', poster: '/videos/compressed/copy_0F81FB2F-102F-4214-97D4-1DC003534AFF.webp' },
  { id: 8, title: 'Recent Shoot 02', category: 'Video Editing', video: '/videos/compressed/copy_7951F3EE-1DB2-414B-B2B4-C42C619B864D.mp4', poster: '/videos/compressed/copy_7951F3EE-1DB2-414B-B2B4-C42C619B864D.webp' },
  { id: 9, title: 'Brand Story 01', category: 'Social Media Management', video: '/videos/compressed/D6B3B1FE-1569-4E77-BF4B-4E6F7C7304CC.mp4', poster: '/videos/compressed/D6B3B1FE-1569-4E77-BF4B-4E6F7C7304CC.webp' },
  { id: 10, title: 'Brand Story 02', category: 'Content Shoot', video: '/videos/compressed/FC4AC83A-2E48-43DA-A1A0-EB022DD0CEA8.mp4', poster: '/videos/compressed/FC4AC83A-2E48-43DA-A1A0-EB022DD0CEA8.webp' },
]

export const WORK_ITEMS = WORK_ITEMS_SOURCE.map((item) => ({
  ...item,
  video: withBasePath(item.video),
  poster: withBasePath(item.poster),
}))

export const SERVICES = [
  {
    title: 'Content Shoot',
    description: 'Professional photo and video production tailored to your brand identity.',
    features: ['Brand photoshoots', 'Reels & TikTok content', 'Product videography', 'Event coverage'],
  },
  {
    title: 'Video Editing',
    description: 'Scroll-stopping edits that keep your audience engaged.',
    features: ['Reel & Shorts editing', 'Color grading', 'Motion graphics', 'Audio sweetening'],
  },
  {
    title: 'Social Media Management',
    description: 'Full-service management to grow and engage your community.',
    features: ['Content strategy', 'Daily posting', 'Community engagement', 'Analytics & reporting'],
  },
]

// -------------------------------------------------------
// New Shiva personal portfolio content
// -------------------------------------------------------

export const SHIVA = {
  name: 'SHIVA!!!',
  role: 'Digital Creator | Content Creator',
  tagline: 'Creating moments. Connecting people. Reaching millions.',
  heroHeadline: 'SHIVA!!!',
  heroSubhead: 'Creating Content. Connecting People. Reaching Millions.',
  heroBio:
    'A digital creator who turns everyday moments, relatable experiences and creative ideas into content that entertains millions.',
  heroStats: [
    { label: 'Followers', value: '18.6K+' },
    { label: 'Reel Views', value: '20Cr+' },
    { label: '90-Day Views', value: '1.5M+' },
  ],
  heroCTAs: [
    { label: 'Explore My Content', href: '#featured-content', primary: true },
    { label: 'Collaborate With Me', href: '#brand-collaborations', primary: false },
  ],
  instagram: '@zhivahhhh',
  instagramUrl: 'https://www.instagram.com/zhivahhhh/',
  email: 'Sivapriyan1495@gmail.com',
  emailUrl: 'mailto:Sivapriyan1495@gmail.com',
  whatsapp: 'https://wa.me/917667769909',
}

export const SHIVA_ABOUT = {
  heading: 'More Than Just Content. It&rsquo;s About Creating Moments.',
  intro: "I'm Shiva, a digital creator passionate about creating entertaining and relatable content that connects with people.",
  body1:
    'From everyday experiences and friendships to humour, trends and creative storytelling, I enjoy transforming simple moments into content that people love watching and sharing.',
  body2:
    'What started as sharing content has grown into a digital presence reaching millions of viewers.',
  body3:
    'My approach is simple: Be creative, stay relatable and make every piece of content worth watching.',
}

export const SHIVA_JOURNEY = {
  heading: 'From Posting Content to Reaching Millions',
  intro: 'Every post is an opportunity to connect with someone new.',
  body:
    'Through consistency, creativity and understanding what audiences enjoy, I&rsquo;ve grown my Instagram presence and reached viewers far beyond my follower base.',
  stats: [
    { value: '20Cr+', label: 'Total cumulative Reel views' },
    { value: '18.6K+', label: 'Instagram followers' },
    { value: '796K+', label: 'Unique viewers in the last 90 days' },
    { value: '1.58M+', label: 'Total Instagram views in the last 90 days' },
    { value: '10.7M+', label: 'Highest individually visible Reel views' },
  ],
}

export const SHIVA_FEATURED = {
  heading: 'Moments That Reached Millions',
  intro: 'A collection of my most-viewed and favourite Instagram Reels.',
  reels: [
    { views: '10.7 Million Views' },
    { views: '7.4 Million Views' },
    { views: '4.2 Million Views' },
    { views: '477K+ Views' },
    { views: '129K+ Views' },
  ],
  cta: 'Watch on Instagram',
  ctaUrl: 'https://www.instagram.com/zhivahhhh/',
}

export const SHIVA_PERFORMANCE = {
  heading: 'Numbers That Tell the Story',
  intro: 'My content reaches audiences beyond my existing community.',
  subheading: '90-Day Instagram Performance',
  metrics: [
    { value: '1,581,361', label: 'total views' },
    { value: '796,691', label: 'unique viewers' },
    { value: '1,497,844', label: 'non-follower views' },
    { value: '82,135', label: 'follower views' },
  ],
  distribution: [
    { label: 'Reels', value: '1.5M views' },
    { label: 'Stories', value: '49K views' },
    { label: 'Posts', value: '23K views' },
  ],
  note:
    'These figures demonstrate the reach and discovery potential of my short-form content.',
}

export const SHIVA_COLLABS = {
  heading: "Let's Create Something People Remember.",
  intro:
    'Looking to connect your brand with an engaged digital audience?',
  body:
    'I am open to creative collaborations, promotional campaigns and brand partnerships that bring value to both brands and audiences.',
  opportunities: [
    'Instagram Reel promotions',
    'Sponsored content',
    'Product promotions',
    'Brand awareness campaigns',
    'Creative collaborations',
  ],
  cta: "Let's Collaborate",
  ctaUrl: '#connect',
}

export const SHIVA_CONNECT = {
  heading: 'Stay Connected. Stay Entertained.',
  intro: 'Follow my journey and discover my latest content.',
  cta: 'Follow on Instagram',
  ctaUrl: 'https://www.instagram.com/zhivahhhh/',
  emailLabel: 'For business enquiries and collaborations:',
  email: 'Sivapriyan1495@gmail.com',
  emailUrl: 'mailto:Sivapriyan1495@gmail.com',
}

// -------------------------------------------------------
// Shiva pricing plans (restored)
// -------------------------------------------------------

export const SHIVA_PLANS = [
  {
    name: 'Starter Plan',
    price: '₹12,000',
    period: '/ month',
    featured: false,
    items: [
      '1 Instagram Reel promotion',
      '1 on-site shoot session',
      'Professional video editing',
      'Content planning',
      'Captions and hashtags',
    ],
  },
  {
    name: 'Growth Plan',
    price: '₹20,000',
    period: '/ month',
    featured: true,
    items: [
      '2 Instagram Reel promotions',
      '2 on-site shoot sessions',
      'Professional video editing',
      'Content strategy and calendar',
      'Captions, hashtags and posting',
      'Monthly performance report',
    ],
  },
  {
    name: 'Premium Plan',
    price: '₹30,000',
    period: '/ month',
    featured: false,
    items: [
      '3 Instagram Reel promotions',
      '3 on-site shoot sessions',
      'Premium cinematic video editing',
      'Complete social media management',
      'Advanced content strategy',
      'Monthly performance analysis',
      'Brand awareness campaigns',
    ],
  },
]

// -------------------------------------------------------
// Shiva personal images (added by user)
// -------------------------------------------------------

export const SHIVA_IMAGES = {
  profile: withBasePath('/shiva-profile.jpg'),
}
