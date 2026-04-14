export const ADSENSE_CONFIG = {
  PUBLISHER_ID: process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || 'ca-pub-6979038780373619',
  
  ENABLED: process.env.NEXT_PUBLIC_ADSENSE_ENABLED !== 'false',
  
  SCRIPT_URL: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js`,
  
  SLOTS: {
    HORIZONTAL_BANNER: {
      id: process.env.NEXT_PUBLIC_AD_SLOT_HORIZONTAL || '3135720522',
      format: 'horizontal' as const,
      dimensions: { width: 728, height: 90 },
      description: '首页横幅广告',
    },
    RECTANGLE_SIDEBAR: {
      id: process.env.NEXT_PUBLIC_AD_SLOT_RECTANGLE || '3135720522',
      format: 'rectangle' as const,
      dimensions: { width: 300, height: 250 },
      description: '侧边栏矩形广告',
    },
    AUTO_RESPONSIVE: {
      id: process.env.NEXT_PUBLIC_AD_SLOT_AUTO || '3135720522',
      format: 'auto' as const,
      description: '自适应广告',
    },
    VERTICAL_SIDEBAR: {
      id: process.env.NEXT_PUBLIC_AD_SLOT_VERTICAL || '3135720522',
      format: 'vertical' as const,
      dimensions: { width: 160, height: 600 },
      description: '侧边栏垂直广告',
    },
    IN_FEED: {
      id: process.env.NEXT_PUBLIC_AD_SLOT_INFEED || '3135720522',
      format: 'fluid' as const,
      description: '信息流广告（文章列表中）',
    },
    IN_ARTICLE: {
      id: process.env.NEXT_PUBLIC_AD_SLOT_INARTICLE || '3135720522',
      format: 'fluid' as const,
      description: '文章内嵌广告（文章内容中）',
    },
  },
  
  FORMATS: {
    AUTO: 'auto',
    HORIZONTAL: 'horizontal',
    RECTANGLE: 'rectangle',
    VERTICAL: 'vertical',
  } as const,
  
  POSITIONS: {
    HOME_TOP: 'home_top',
    HOME_BOTTOM: 'home_bottom',
    ARTICLE_TOP: 'article_top',
    ARTICLE_SIDEBAR: 'article_sidebar',
    ARTICLE_BOTTOM: 'article_bottom',
    CATEGORY_TOP: 'category_top',
    CATEGORY_SIDEBAR: 'category_sidebar',
    CATEGORY_BOTTOM: 'category_bottom',
    SEARCH_TOP: 'search_top',
    SEARCH_BOTTOM: 'search_bottom',
    RUMOR_TOP: 'rumor_top',
    RUMOR_MIDDLE: 'rumor_middle',
    RUMOR_BOTTOM: 'rumor_bottom',
  } as const,
  
  POSITION_CONFIG: {
    home_top: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    home_bottom: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    article_top: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    article_sidebar: {
      slot: 'RECTANGLE_SIDEBAR',
      className: '',
    },
    article_bottom: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    category_top: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    category_sidebar: {
      slot: 'RECTANGLE_SIDEBAR',
      className: '',
    },
    category_bottom: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    search_top: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    search_bottom: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    rumor_top: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    rumor_middle: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
    rumor_bottom: {
      slot: 'HORIZONTAL_BANNER',
      className: 'mx-auto',
    },
  } as const,
} as const;

export type AdFormat = typeof ADSENSE_CONFIG.FORMATS[keyof typeof ADSENSE_CONFIG.FORMATS];
export type AdPosition = typeof ADSENSE_CONFIG.POSITIONS[keyof typeof ADSENSE_CONFIG.POSITIONS];

export const getAdSlot = (position: AdPosition) => {
  const config = ADSENSE_CONFIG.POSITION_CONFIG[position];
  if (!config) {
    console.warn(`Unknown ad position: ${position}`);
    return ADSENSE_CONFIG.SLOTS.AUTO_RESPONSIVE;
  }
  return ADSENSE_CONFIG.SLOTS[config.slot as keyof typeof ADSENSE_CONFIG.SLOTS];
};

export const getAdConfig = (position: AdPosition) => {
  const slotConfig = getAdSlot(position);
  const positionConfig = ADSENSE_CONFIG.POSITION_CONFIG[position];
  
  return {
    slot: slotConfig.id,
    format: slotConfig.format,
    className: positionConfig?.className || '',
  };
};

export const isAdSenseEnabled = () => {
  return ADSENSE_CONFIG.ENABLED && ADSENSE_CONFIG.PUBLISHER_ID;
};

export const getAdSenseScriptUrl = () => {
  return `${ADSENSE_CONFIG.SCRIPT_URL}?client=${ADSENSE_CONFIG.PUBLISHER_ID}`;
};
