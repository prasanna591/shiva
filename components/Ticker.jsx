const ITEMS = [
  'Content shoots',
  'Reels & Shorts',
  'Colour grading',
  'Motion graphics',
  'Social strategy',
  'Community management',
  'Brand films',
  'Product video',
]

function Group({ duplicate = false }) {
  return (
    <div className={`ticker-group ${duplicate ? 'ticker-dupe' : ''}`} aria-hidden="true">
      {ITEMS.map((item) => (
        <span className="ticker-item" key={`${duplicate ? 'dupe-' : ''}${item}`}>{item}</span>
      ))}
    </div>
  )
}

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <Group />
        <Group duplicate />
      </div>
    </div>
  )
}
