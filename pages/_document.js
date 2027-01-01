import { Html, Head, Main, NextScript } from 'next/document'

// set the theme before the first paint to avoid a flash
const themeScript = `(function(){var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'planer-dark':'planer-light';document.documentElement.dataset.theme=t})()`

export default function Document() {
  return (
    <Html lang='bs' suppressHydrationWarning>
      <Head>
        <link rel='manifest' href='/manifest.webmanifest' />
        <link rel='apple-touch-icon' href='/icon-192.png' />
        <meta name='theme-color' content='#0f766e' />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
