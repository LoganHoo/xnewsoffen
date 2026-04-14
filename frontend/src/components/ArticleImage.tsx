'use client';

import React, { useState } from 'react';

interface ArticleImageProps {
  src: string | undefined;
  alt: string;
  className?: string;
  fallbackSrc?: string;
}

export default function ArticleImage({
  src,
  alt,
  className = '',
  fallbackSrc = '/images/default-article-cover.svg',
}: ArticleImageProps) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setImgSrc(fallbackSrc);
      setHasError(true);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  );
}
