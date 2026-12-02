import Link from 'next/link'
import Image from 'next/image'
import { withBasePath } from '../lib/assets'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Link href="/" className="logo footer-logo" aria-label="UNFOLD home">
          <Image src={withBasePath('/logo.png')} alt="" width={596} height={144} />
        </Link>
        <p suppressHydrationWarning>&copy; {new Date().getFullYear()} UNFOLD Agency. All rights reserved.</p>
      </div>
    </footer>
  )
}
