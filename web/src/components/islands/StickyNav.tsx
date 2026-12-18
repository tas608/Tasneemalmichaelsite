import { useState, useEffect } from 'react';
import { analytics } from '../../lib/analytics';

interface NavSection {
  id: string;
  label: string;
}

interface StickyNavProps {
  name: string;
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

export function StickyNav({ name, sections }: StickyNavProps) {
  const [isSticky, setIsSticky] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky nav after scrolling past hero
      const heroElement = document.getElementById('hero');
      if (heroElement) {
        const heroBottom = heroElement.offsetTop + heroElement.offsetHeight;
        setIsSticky(window.scrollY > heroBottom - 100);
      }

      // Determine active section
      const sectionIds = ['about', 'experience', 'media', 'contact'];
      let currentSection = '';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom > 150) {
            currentSection = id;
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSectionClick = (sectionId: string) => {
    analytics.navClick(sectionId, 'sticky_nav');
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop =
        element.getBoundingClientRect().top + window.scrollY - 80;
      smoothScrollTo(offsetTop);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSticky
          ? 'translate-y-0 opacity-100 bg-white/80 dark:bg-stone-950/80 backdrop-blur-md border-b border-stone-200/50 dark:border-stone-800/50'
          : '-translate-y-full opacity-0'
      }`}
    >
      <div className="w-full max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between h-14">
          <button
            onClick={() => smoothScrollTo(0)}
            className="text-xl font-semibold text-stone-900 dark:text-stone-100 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            {name}
          </button>

          <nav className="flex items-center gap-6">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => handleSectionClick(section.id)}
                className={`relative text-sm tracking-wide transition-colors duration-200 py-3 ${
                  activeSection === section.id
                    ? 'text-teal-600 dark:text-teal-400'
                    : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                {section.label}
                {activeSection === section.id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-teal-600 dark:bg-teal-400 rounded-full" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default StickyNav;
