'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG, isAdSenseEnabled } from '@/config/ads.config';

interface InArticleAdProps {
  slot?: string;
  className?: string;
}

export default function InArticleAd({ 
  slot, 
  className = '' 
}: InArticleAdProps) {
  const adRef = useRef<HTMLModElement>(null);
  const adLoaded = useRef(false);

  const adSlot = slot || process.env.NEXT_PUBLIC_AD_SLOT_INARTICLE || '3135720522';

  useEffect(() => {
    if (!isAdSenseEnabled()) {
      return;
    }

    if (adLoaded.current || !adRef.current) {
      return;
    }

    try {
      const adsbygoogle = (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || [];
      (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle = adsbygoogle;
      adsbygoogle.push({});
      adLoaded.current = true;
    } catch (error) {
      console.error('AdSense In-Article error:', error);
    }
  }, []);

  if (!isAdSenseEnabled()) {
    return null;
  }

  return (
    <div className={`ad-container in-article-ad my-8 ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', textAlign: 'center' }}
        data-ad-layout="in-article"
        data-ad-format="fluid"
        data-ad-client={ADSENSE_CONFIG.PUBLISHER_ID}
        data-ad-slot={adSlot}
      />
    </div>
  );
}
