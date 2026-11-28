import '../styles/globals.css'

export default function MyApp({ Component, pageProps }) {
  return (
    <main className="min-h-screen antialiased">
      <Component {...pageProps} />
    </main>
  )
}
