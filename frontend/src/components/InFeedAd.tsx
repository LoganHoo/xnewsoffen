'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG, isAdSenseEnabled } from '@/config/ads.config';

interface InFeedAdProps {
  slot?: string;
  className?: string;
}

export default function InFeedAd({ 
  slot, 
  className = '' 
}: InFeedAdProps) {
  const adRef = useRef<HTMLModElement>(null);
  const adLoaded = useRef(false);

  const adSlot = slot || process.env.NEXT_PUBLIC_AD_SLOT_INFEED || '3135720522';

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
      console.error('AdSense In-Feed error:', error);
    }
  }, []);

  if (!isAdSenseEnabled()) {
    return null;
  }

  return (
    <div className={`ad-container in-feed-ad my-5 ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-format="fluid"
        data-ad-layout-key="-fb+5w+4e-db+86"
        data-ad-client={ADSENSE_CONFIG.PUBLISHER_ID}
        data-ad-slot={adSlot}
      />
    </div>
  );
}
