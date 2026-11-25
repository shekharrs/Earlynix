import React, { useEffect } from 'react';
import { siteConfig } from '@/config/site.config';

interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description = siteConfig.description,
  canonicalUrl,
}) => {
  const fullTitle = title
    ? `${title} | Earlynix`
    : `Earlynix — ${siteConfig.positioning}`;

  useEffect(() => {
    document.title = fullTitle;

    // Update meta description
    let metaDescription = document.querySelector("meta[name='description']");
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Update canonical if provided
    if (canonicalUrl) {
      let canonicalLink = document.querySelector("link[rel='canonical']");
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);
    }
  }, [fullTitle, description, canonicalUrl]);

  return null;
};
