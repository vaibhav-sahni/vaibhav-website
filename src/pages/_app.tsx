import '../globalStyles.scss';

import type {AppProps} from 'next/app';
import {IBM_Plex_Mono, IBM_Plex_Sans} from 'next/font/google';
import {memo} from 'react';

const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-sans',
});
const mono = IBM_Plex_Mono({subsets: ['latin'], weight: ['400'], variable: '--font-mono'});

const MyApp = memo(
  ({Component, pageProps}: AppProps): JSX.Element => (
    <div className={`${sans.variable} ${mono.variable}`} style={{fontFamily: 'var(--font-sans)'}}>
      <Component {...pageProps} />
    </div>
  ),
);

export default MyApp;
