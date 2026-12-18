import { track } from '@vercel/analytics';

export const analytics = {
  // Navigation events
  navClick: (section: string, source: 'sticky_nav' | 'hero_nav') => {
    track('nav_click', { section, source });
  },

  // Social link clicks
  socialClick: (platform: string, location: 'hero' | 'contact') => {
    track('social_click', { platform, location });
  },

  // Outbound link clicks
  outboundClick: (url: string, title: string, category: string) => {
    track('outbound_click', { url, title, category });
  },

  // Contact actions
  emailClick: () => {
    track('email_click');
  },

  phoneClick: () => {
    track('phone_click');
  },

  // Scroll depth tracking
  scrollDepth: (depth: number) => {
    track('scroll_depth', { depth });
  },
};
