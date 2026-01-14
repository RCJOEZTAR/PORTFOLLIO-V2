import React from 'react';
import { Helmet } from 'react-helmet-async';
import { JSONLD } from './JSONLD';

interface SEOProps {
  title?: string;
  description?: string;
  name?: string;
  type?: string;
  image?: string;
  url?: string;
}

export default function SEO({
  title,
  description,
  name = 'RC Portfolio',
  type = 'website',
  image,
  url,
}: SEOProps) {
  const defaultTitle = 'RC Portfolio | Creative Technologist';
  const defaultDescription = 'Portfolio of RC, a Creative Technologist specializing in 3D Web Experiences, React, and Interactive Design.';
  
  // Construct absolute URL for images
  const siteUrl = window.location.origin;
  const metaImage = image ? (image.startsWith('http') ? image : `${siteUrl}${image}`) : `${siteUrl}/assets/card.png`;
  const metaUrl = url ? (url.startsWith('http') ? url : `${siteUrl}${url}`) : window.location.href;
  
  const metaTitle = title ? `${title} | ${name}` : defaultTitle;
  const metaDescription = description || defaultDescription;

  const personSchema = {
    name: "RC",
    jobTitle: "Creative Technologist",
    url: siteUrl,
    sameAs: [
      "https://github.com/RCJOEZTAR",
      "https://discord.com/users/1189625820902338641"
    ],
    description: defaultDescription,
    image: metaImage
  };

  return (
    <>
      <Helmet>
      {/* Standard metadata tags */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={metaUrl} />

      {/* Open Graph tags */}
      <meta property="og:url" content={metaUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:site_name" content={name} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={name} />
      <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={metaImage} />
      </Helmet>
      <JSONLD type="Person" data={personSchema} />
    </>
  );
}
