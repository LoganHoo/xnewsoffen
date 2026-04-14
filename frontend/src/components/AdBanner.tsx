'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG, AdFormat, AdPosition, getAdConfig, isAdSenseEnabled } from '@/config/ads.config';

interface AdBannerProps {
  slot?: string;
  position?: AdPosition;
  className?: string;
  format?: AdFormat;
}

export default function AdBanner({ 
  slot, 
  position, 
  className = '', 
  format 
}: AdBannerProps) {
  const adRef = useRef<HTMLModElement>(null);
  const adLoaded = useRef(false);

  const adConfig = position 
    ? getAdConfig(position)
    : { slot: slot || ADSENSE_CONFIG.SLOTS.AUTO_RESPONSIVE.id, format: format || 'auto', className };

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
      console.error('AdSense error:', error);
    }
  }, []);

  if (!isAdSenseEnabled()) {
    return null;
  }

  const formatStyles: Record<string, React.CSSProperties> = {
    auto: { 
      display: 'block', 
      minHeight: '90px',
      width: '100%',
    },
    rectangle: { 
      display: 'block', 
      width: '300px', 
      height: '250px',
      margin: '0 auto',
    },
    horizontal: { 
      display: 'block', 
      width: '728px', 
      height: '90px',
      maxWidth: '100%',
      margin: '0 auto',
    },
    vertical: { 
      display: 'block', 
      width: '160px', 
      height: '600px',
      margin: '0 auto',
    },
  };

  const formatClasses: Record<string, string> = {
    auto: 'w-full',
    rectangle: 'flex justify-center',
    horizontal: 'flex justify-center',
    vertical: 'flex justify-center',
  };

  const combinedClassName = `${formatClasses[adConfig.format] || formatClasses.auto} ${className}`.trim();

  return (
    <div className={`ad-container ${combinedClassName}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={formatStyles[adConfig.format] || formatStyles.auto}
        data-ad-client={ADSENSE_CONFIG.PUBLISHER_ID}
        data-ad-slot={adConfig.slot}
        data-ad-format={adConfig.format === 'auto' ? 'auto' : undefined}
        data-full-width-responsive={adConfig.format === 'auto' ? 'true' : undefined}
      />
    </div>
  );
}
