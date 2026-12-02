import { withBasePath } from '../lib/assets'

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
