import { Html, Head, Main, NextScript } from 'next/document'
import { fontClasses } from '@/lib/fonts'
import { themeScript } from '@/lib/theme-script'

export default function Document() {
  return (
    <Html lang="en" data-lg-system="" className={fontClasses}>
      <Head>
        <meta name="theme-color" content="#8b1e32" />
        <link rel="icon" href="/favicon.svg" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </Head>
      <body>
        <Main />
        <script defer type="module" src="/spt/liquid-glass.js" />
        <NextScript />
      </body>
    </Html>
  )
}
