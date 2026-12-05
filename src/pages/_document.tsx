import {Head, Html, Main, NextScript} from 'next/document';

// next/document <Head /> vs next/head <Head />
//
// next/document Head is rendered once on the server. This is different from next/head which will
// rebuild the next/head fields each time it's called, and won't overwrite next/document's Head.

const introScript = `try{var m=function(q){return window.matchMedia(q).matches};if(!m('(prefers-reduced-motion: reduce)')&&!sessionStorage.getItem('intro-seen'))document.documentElement.dataset.intro='1'}catch(e){}`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        {/* google translate breaks react:
          - https://github.com/facebook/react/issues/11538
          - https://bugs.chromium.org/p/chromium/issues/detail?id=872770 */}
        <meta content="notranslate" name="google" />
        {/* Decide before first paint whether to play the intro, so windows never flash. Without JS the
          flag is never set and every window shows. */}
        <script dangerouslySetInnerHTML={{__html: introScript}} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
