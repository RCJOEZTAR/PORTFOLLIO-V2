import React from 'react';
import { Helmet } from 'react-helmet-async';

interface JSONLDProps {
  type: 'Person' | 'Organization' | 'WebSite' | 'WebPage' | 'CreativeWork';
  data: Record<string, any>;
}

export const JSONLD: React.FC<JSONLDProps> = ({ type, data }) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};
