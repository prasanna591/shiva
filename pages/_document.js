import { Html, Head, Main, NextScript } from 'next/document'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content="#f4efe4" />
        <meta name="color-scheme" content="light" />
        <link rel="icon" href={`${basePath}/favicon.svg`} type="image/svg+xml" />
        <style
          dangerouslySetInnerHTML={{
            __html: `
@font-face {
  font-family: 'Bricolage Grotesque';
  src: url('${basePath}/fonts/bricolage-grotesque-latin.woff2') format('woff2');
  font-weight: 200 800;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Archivo';
  src: url('${basePath}/fonts/archivo-latin.woff2') format('woff2');
  font-weight: 400 600;
  font-style: normal;
  font-display: swap;
}`,
          }}
        />
        <link
          rel="preload"
          href={`${basePath}/fonts/bricolage-grotesque-latin.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href={`${basePath}/fonts/archivo-latin.woff2`}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://www.instagram.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://wa.me" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.instagram.com" />
        <link rel="dns-prefetch" href="https://wa.me" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
