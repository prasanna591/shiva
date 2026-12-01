import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Work from '../components/Work'
import Services from '../components/Services'
import About from '../components/About'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'
import { useState } from 'react'
import VideoLightbox from '../components/VideoLightbox'
import MotionProvider from '../components/MotionProvider'
import CursorFX from '../components/CursorFX'

export default function Home() {
  const [video, setVideo] = useState(null)

  const openVideo = (videoSrc, posterSrc) => {
    setVideo({ videoSrc, posterSrc })
  }

  return (
    <div className="bg-black text-white">
      <MotionProvider />
      <Navbar />
      <Hero />
      <Work openVideo={openVideo} />
      <Services />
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
