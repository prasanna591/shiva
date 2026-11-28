export default function VideoLightbox({ isOpen, onClose, videoSrc, posterSrc }) {
  if (!isOpen) return null
  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close">&times;</button>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <video controls autoPlay playsInline poster={posterSrc} src={videoSrc} preload="metadata" />
      </div>
    </div>
  )
}
