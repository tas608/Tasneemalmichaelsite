import type { ReactNode } from 'react';
import { analytics } from '../../lib/analytics';

type SocialPlatform = 'linkedin' | 'instagram' | 'facebook' | 'x' | 'bluesky' | 'threads' | 'tiktok' | 'youtube' | 'medium' | 'substack' | 'github' | 'website';

interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  order?: number;
}

interface NavSection {
  id: string;
  label: string;
}

interface HeroProps {
  hero: {
    name: string;
    nickname?: string;
    intro: string;
    photo: string;
  };
  socialLinks: SocialLink[];
  sections: NavSection[];
}

function smoothScrollTo(targetY: number, duration = 600) {
  const startY = window.scrollY;
  const difference = targetY - startY;
  const startTime = performance.now();

  function easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3);
  }

  function step(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutCubic(progress);

    window.scrollTo(0, startY + difference * easedProgress);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

const socialIcons: Record<SocialPlatform, ReactNode> = {
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  ),
  bluesky: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z" />
    </svg>
  ),
  threads: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.182.408-2.256 1.33-3.022.88-.73 2.082-1.146 3.48-1.206.968-.04 1.946.023 2.881.113v-.353c0-1.586-.395-2.74-1.147-3.38-.614-.522-1.5-.81-2.628-.857l-.107-.002c-1.077 0-2.086.322-2.703.86-.668.583-1.056 1.434-1.134 2.506l-2.082-.073c.12-1.616.768-2.934 1.877-3.815C9.18 4.01 10.643 3.5 12.295 3.5c1.667 0 3.104.488 4.155 1.409 1.267 1.11 1.91 2.766 1.91 4.923v.677c.892.217 1.663.556 2.296 1.011 1.077.775 1.823 1.913 2.16 3.29.425 1.737.144 3.874-1.519 5.5-1.86 1.82-4.193 2.628-7.346 2.69h-.063Zm-.156-9.755c-.932.04-1.681.283-2.168.706-.47.409-.7.934-.666 1.517.034.625.308 1.133.792 1.468.55.38 1.307.545 2.129.497 1.063-.057 1.88-.442 2.432-1.145.384-.49.654-1.106.804-1.839a13.772 13.772 0 0 0-3.323-.204Z" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  medium: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  ),
  substack: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  ),
  website: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.5 2.05A9.943 9.943 0 0 1 16.79 4.5H11.5V2.05zm-1 0V4.5H5.21a9.943 9.943 0 0 1 5.29-2.45zM4.26 6h5.74v4H3.05c.162-1.483.584-2.854 1.21-4zm7.24 0h5.74c.626 1.146 1.048 2.517 1.21 4h-6.95V6zm7.45 0c.66 1.164 1.13 2.507 1.29 4h-1.77c-.14-1.431-.49-2.794-1.02-4h1.5zM2.05 11.5h1.77c.14 1.431.49 2.794 1.02 4H3.34c-.66-1.164-1.13-2.507-1.29-4zm3.25 0h6.95v4H5.51c-.162-1.483-.584-2.854-1.21-4zm8.45 0h6.95c-.162 1.483-.584 2.854-1.21 4H13.75v-4zm8.2 0h1.77c-.16 1.493-.63 2.836-1.29 4h-1.5c.53-1.206.88-2.569 1.02-4zM5.21 17h5.29v2.45a9.943 9.943 0 0 1-5.29-2.45zm6.79 0h5.79a9.943 9.943 0 0 1-5.79 2.45V17z" />
    </svg>
  ),
};

export function HeroSection({ hero, socialLinks, sections }: HeroProps) {
  const handleSectionClick = (sectionId: string) => {
    analytics.navClick(sectionId, 'hero_nav');
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop =
        element.getBoundingClientRect().top + window.scrollY - 80;
      smoothScrollTo(offsetTop);
    }
  };

  const handleSocialClick = (platform: string) => {
    analytics.socialClick(platform, 'hero');
  };

  const nameParts = hero.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');
  const nickname = hero.nickname || 'Tas';

  return (
    <section
      id="hero"
      className="min-h-[85vh] flex items-center pt-16 md:pt-0 bg-gradient-to-br from-stone-50 via-stone-50 to-teal-50/30 dark:from-stone-950 dark:via-stone-950 dark:to-teal-950/20"
    >
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Name with hover accent on "Tas" within Tasneem */}
            <h1 className="group text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-stone-900 dark:text-stone-100 cursor-default">
              <span className="transition-colors duration-300 ease-out group-hover:text-teal-600 dark:group-hover:text-teal-400">
                Tas
              </span>
              <span>neem</span>
              <br />
              <span>{lastName}</span>
            </h1>

            {/* Intro */}
            <p className="text-lg md:text-xl text-stone-600 dark:text-stone-400 leading-relaxed max-w-2xl">
              {hero.intro}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-1 -ml-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  onClick={() => handleSocialClick(link.platform)}
                  className="p-3 text-stone-400 hover:text-teal-600 dark:text-stone-500 dark:hover:text-teal-400 transition-colors duration-200 rounded-full hover:bg-teal-50 dark:hover:bg-teal-950/50"
                >
                  {socialIcons[link.platform]}
                </a>
              ))}
            </div>

            {/* Section Navigation */}
            <nav className="flex items-center gap-6 pt-4">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => handleSectionClick(section.id)}
                  className="relative text-base tracking-wide transition-colors duration-200 text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-teal-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {section.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-teal-300/60 to-amber-200/40 dark:from-teal-700/50 dark:to-stone-700/40 rounded-2xl -rotate-3" />
              <img
                src={hero.photo}
                alt={hero.name}
                width={320}
                height={320}
                className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 object-cover rounded-xl shadow-lg ring-1 ring-stone-200/50 dark:ring-stone-700/50"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
