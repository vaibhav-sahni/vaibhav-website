import {NextPage} from 'next';
import Head from 'next/head';
import {useRouter} from 'next/router';
import {memo, PropsWithChildren} from 'react';

type HomepageMeta = {title: string; description: string};

const Page: NextPage<PropsWithChildren<HomepageMeta>> = memo(({children, title, description}) => {
  const {asPath: pathname} = useRouter();
  // Canonical/OG base url: override with NEXT_PUBLIC_SITE_URL (e.g. once a custom domain is set up)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://vaibhavsahni.vercel.app';

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta content={description} name="description" />

        {/* several domains list the same content, make sure google knows we mean this one. */}
        {siteUrl ? <link href={`${siteUrl.replace(/\/$/, '')}${pathname}`} key="canonical" rel="canonical" /> : null}

        <link href="/favicon.ico" rel="icon" sizes="any" />

        {/* Open Graph : https://ogp.me/ */}
        <meta content={title} property="og:title" />
        <meta content={description} property="og:description" />
        {siteUrl ? <meta content={`${siteUrl.replace(/\/$/, '')}${pathname}`} property="og:url" /> : null}

        {/* Twitter: https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/markup */}
        <meta content={title} name="twitter:title" />
        <meta content={description} name="twitter:description" />
      </Head>
      {children}
    </>
  );
});

Page.displayName = 'Page';
export default Page;
