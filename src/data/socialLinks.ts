export interface SocialPlatformConfig {
  id: 'facebook' | 'youtube' | 'instagram' | 'x' | 'whatsapp' | 'tiktok' | 'linkedin';
  name: string;
  url: string;
  handle: string;
  ariaLabel: string;
  brandColor: string;
  isAvailable: boolean;
  actionText: string;
}

export interface SocialLinksMap {
  facebook: SocialPlatformConfig;
  youtube: SocialPlatformConfig;
  instagram: SocialPlatformConfig;
  x: SocialPlatformConfig;
  whatsapp: SocialPlatformConfig;
  tiktok?: SocialPlatformConfig;
  linkedin?: SocialPlatformConfig;
}

export const HANGOUT_SOCIAL_LINKS: SocialLinksMap = {
  facebook: {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://web.facebook.com/hangoutgh',
    handle: '@hangoutgh',
    ariaLabel: 'Visit Hangout GH on Facebook (opens in a new tab)',
    brandColor: '#1877F2',
    isAvailable: true,
    actionText: 'Follow on Facebook'
  },
  youtube: {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com/hangoutgh',
    handle: '@hangoutgh',
    ariaLabel: 'Subscribe to Hangout GH on YouTube (opens in a new tab)',
    brandColor: '#FF0000',
    isAvailable: true,
    actionText: 'Subscribe on YouTube'
  },
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/hangoutgh',
    handle: '@hangoutgh',
    ariaLabel: 'Follow Hangout GH on Instagram (opens in a new tab)',
    brandColor: '#E4405F',
    isAvailable: true,
    actionText: 'Follow on Instagram'
  },
  x: {
    id: 'x',
    name: 'X',
    url: 'https://x.com/hangoutghcom',
    handle: '@hangoutghcom',
    ariaLabel: 'Follow Hangout GH on X (opens in a new tab)',
    brandColor: '#000000',
    isAvailable: true,
    actionText: 'Follow on X'
  },
  whatsapp: {
    id: 'whatsapp',
    name: 'WhatsApp',
    url: 'https://wa.me/233243788601',
    handle: '0243788601',
    ariaLabel: 'Chat directly with Hangout GH on WhatsApp (opens in a new tab)',
    brandColor: '#25D366',
    isAvailable: true,
    actionText: 'Chat on WhatsApp'
  }
};

/**
 * Filtered array of currently verified, active official handles
 */
export const ACTIVE_SOCIAL_HANDLES = Object.values(HANGOUT_SOCIAL_LINKS).filter(
  item => item.isAvailable && item.url
);

/**
 * Safe helper to track external social clicks
 */
export function trackSocialClick(platform: string, context: string) {
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('hangout_social_click', {
          detail: { platform, context, timestamp: new Date().toISOString() }
        })
      );
    }
  } catch {
    // Non-blocking
  }
}
