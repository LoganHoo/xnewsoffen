'use client';

import { useEffect, useRef } from 'react';

interface AdBannerProps {
  slot: string;
  className?: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
}

export default function AdBanner({ slot, className = '', format = 'auto' }: AdBannerProps) {
  const adRef = useRef<HTMLModElement>(null);
  const adLoaded = useRef(false);

  useEffect(() => {
    if (adLoaded.current || !adRef.current) return;

    try {
      (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle = (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || [];
      (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle.push({});
      adLoaded.current = true;
    } catch (error) {
      console.error('AdSense error:', error);
    }
  }, []);

  const formatClasses = {
    auto: 'w-full h-[250px]',
    rectangle: 'w-[300px] h-[250px]',
    horizontal: 'w-[728px] h-[90px]',
    vertical: 'w-[160px] h-[600px]',
  };

  return (
    <div className={`ad-container ${className} ${formatClasses[format]}`}>
      <ins
        ref={adRef}
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-6979038780373619"
        data-ad-slot={slot}
        data-ad-format={format === 'auto' ? 'auto' : undefined}
        data-full-width-responsive={format === 'auto' ? 'true' : undefined}
      />
    </div>
  );
}