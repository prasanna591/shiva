import Head from 'next/head'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Ticker from '../components/Ticker'
import Work from '../components/Work'
import Services from '../components/Services'
import Proposal from '../components/Proposal'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'
import VideoLightbox from '../components/VideoLightbox'
import MotionProvider from '../components/MotionProvider'
import CursorFX from '../components/CursorFX'

const TITLE = 'UNFOLD — Content Shoot, Video Editing & Social Media Management'
const DESCRIPTION =
  'UNFOLD is a creative social media agency helping brands show up, stand out, and grow online with content shoots, video editing, and full social media management.'

export default function Home() {
  const [video, setVideo] = useState(null)

  const openVideo = (videoSrc, posterSrc) => {
    setVideo({ videoSrc, posterSrc })
  }

  return (
    <div className="app">
      <Head>
        <title>{TITLE}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
      </Head>
      <MotionProvider />
      <Navbar />
      <Hero />
      <Ticker />
      <Work openVideo={openVideo} />
      <Services />
      <Proposal />
      <About />
      <Contact />
      <Footer />
      <WhatsAppFloat />
      <CursorFX />
      {video && (
        <VideoLightbox
          isOpen
          videoSrc={video.videoSrc}
          posterSrc={video.posterSrc}
          onClose={() => setVideo(null)}
        />
      )}
    </div>
  )
}
