import { Html, Head, Main, NextScript } from 'next/document'

// tema se postavlja prije prvog prikaza, da ekran ne bljesne
const tema = `(function(){var t=localStorage.getItem('tema');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'planer-tamna':'planer';document.documentElement.dataset.theme=t})()`

export default function Document() {
  return (
    <Html lang='bs' suppressHydrationWarning>
      <Head>
        <link rel='manifest' href='/manifest.webmanifest' />
        <link rel='apple-touch-icon' href='/ikona-192.png' />
        <meta name='theme-color' content='#0f766e' />
        <script dangerouslySetInnerHTML={{ __html: tema }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
