import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" style={{scrollBehavior:'smooth'}}>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Archivo+Black&family=Bebas+Neue&family=Fjalla+One&family=Josefin+Sans&family=Mukta&family=Ultra&display=swap" rel="stylesheet"/>
      </Head>
      <body>
        <Main />
        <NextScript/>
      </body>
    </Html>
  )
}
