import React, { useLayoutEffect, useState } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { AppImages } from '../constants/imageConstants';
import { AppExternalLinks } from '../constants/linksConstants';
// import data from '../../meta/config.json';

const data = {
  title: 'NCER Malaysia',
  description:
    'NCER is one of the regions identified under the Ninth Malaysia Plan for the promotion of balanced and equitable national economic development in the north.',
  keywords: 'NCER,NCER Malaysia',
  author: 'NCER,NCER Malaysia',
  ogTitle: 'NCER Malaysia',
  ogDescription:
    'NCER is one of the regions identified under the Ninth Malaysia Plan for the promotion of balanced and equitable national economic development in the north.',
  ogType: 'website',
  ogUrl: 'http://localhost:3000/',
  ogImage: AppExternalLinks.appLogoLight,
  twitterCard: 'summary_large_image',
  twitterTitle: 'NCER Malaysia',
  twitterDescription:
    'NCER is one of the regions identified under the Ninth Malaysia Plan for the promotion of balanced and equitable national economic development in the north.',
  twitterImage: AppExternalLinks.appLogoLight,
  canonicalUrl: 'http://localhost:3000/',
  hreflang: 'en',
  favicon: AppImages.favicon,
  appleTouchIcon: AppImages.appleTouchIcon,
  favicon32: AppImages.favicon32,
  favicon16: AppImages.favicon16,
  // manifest: 'https://www.ncer.com.my/sites/default/files/cropped-ncer-fav-192x192.png',
};

const MetaSettings = () => {
  const [seoData, setSeoData] = useState({});

  useLayoutEffect(() => {
    setSeoData(data);
  }, []);
  return (
    <HelmetProvider>
      <Helmet>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <meta name="keywords" content={seoData.keywords} />
        <meta name="author" content={seoData.author} />

        <meta property="og:title" content={seoData.ogTitle} />
        <meta property="og:description" content={seoData.ogDescription} />
        <meta property="og:type" content={seoData.ogType} />
        <meta property="og:url" content={seoData.ogUrl} />
        <meta property="og:image" content={seoData.ogImage} />

        <meta name="twitter:card" content={seoData.twitterCard} />
        <meta property="twitter:title" content={seoData.twitterTitle} />
        <meta property="twitter:description" content={seoData.twitterDescription} />
        <meta property="twitter:image" content={seoData.twitterImage} />

        <link rel="canonical" href={seoData.canonicalUrl} />
        <link rel="alternate" hreflang={seoData.hreflang} href={seoData.canonicalUrl} />

        <link rel="icon" href={seoData.favicon} type="image/x-icon" />
        <link rel="apple-touch-icon" sizes="180x180" href={seoData.appleTouchIcon} />
        <link rel="icon" type="image/png" sizes="32x32" href={seoData.favicon32} />
        <link rel="icon" type="image/png" sizes="16x16" href={seoData.favicon16} />
        {/* <link rel="manifest" href={seoData.manifest} /> */}
      </Helmet>
    </HelmetProvider>
  );
};

export default MetaSettings;
