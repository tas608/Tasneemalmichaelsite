import { useState, useMemo } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { analytics } from '../../lib/analytics';

interface Publication {
  id: string;
  title: string;
  source: string;
  description?: string;
  date: string;
  url: string;
  category: 'mention' | 'published';
}

interface MediaProps {
  publications: Publication[];
}

type TabType = 'all' | 'mentions' | 'published';

const INITIAL_DISPLAY_COUNT = 6;

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

function PublicationItem({ publication }: { publication: Publication }) {
  const handleClick = () => {
    analytics.outboundClick(publication.url, publication.title, publication.category);
  };

  return (
    <a
      href={publication.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group block py-5 border-b border-stone-200 dark:border-stone-800 last:border-b-0 hover:bg-stone-50 active:bg-stone-50 dark:hover:bg-stone-900/50 dark:active:bg-stone-900/50 -mx-4 px-4 transition-colors"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-medium text-stone-900 dark:text-stone-100 group-hover:text-teal-600 group-active:text-teal-600 dark:group-hover:text-teal-400 dark:group-active:text-teal-400 transition-colors">
              {publication.title}
            </h3>
            <ExternalLink className="w-3.5 h-3.5 text-stone-400 dark:text-stone-500 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity flex-shrink-0" />
          </div>
          <p className="text-sm text-teal-600 dark:text-teal-400 mt-0.5">
            {publication.source}
          </p>
          {publication.description && (
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400 mt-2 line-clamp-2">
            {publication.description}
          </p>
          )}
        </div>
        <time className="text-sm text-stone-500 dark:text-stone-500 whitespace-nowrap flex-shrink-0">
          {formatDate(publication.date)}
        </time>
      </div>
    </a>
  );
}

export function MediaSection({ publications }: MediaProps) {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [showAll, setShowAll] = useState(false);

  const sortedPublications = useMemo(() => {
    return [...publications].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [publications]);

  const filteredPublications = useMemo(() => {
    if (activeTab === 'all') return sortedPublications;
    if (activeTab === 'mentions')
      return sortedPublications.filter((p) => p.category === 'mention');
    return sortedPublications.filter((p) => p.category === 'published');
  }, [sortedPublications, activeTab]);

  const displayedPublications = showAll
    ? filteredPublications
    : filteredPublications.slice(0, INITIAL_DISPLAY_COUNT);

  const hasMore = filteredPublications.length > INITIAL_DISPLAY_COUNT;

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setShowAll(false);
  };

  const tabs: { id: TabType; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'mentions', label: 'Mentions' },
    { id: 'published', label: 'Published' },
  ];

  return (
    <section id="media" className="py-20 px-6 md:py-32">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="mb-12 md:mb-16">
          <div className="inline-block">
            <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-teal-600 dark:text-teal-400">
              Media
            </h2>
            <div className="mt-3 w-full h-0.5 bg-teal-500" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-stone-200 dark:border-stone-800">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors relative ${
                activeTab === tab.id
                  ? 'text-teal-600 dark:text-teal-400'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-300'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-500" />
              )}
            </button>
          ))}
        </div>

        {/* Publications list */}
        <div>
          {displayedPublications.length > 0 ? (
            displayedPublications.map((publication) => (
              <PublicationItem key={publication.id} publication={publication} />
            ))
          ) : (
            <p className="text-stone-500 dark:text-stone-400 py-8 text-center">
              No publications in this category yet.
            </p>
          )}
        </div>

        {/* View more toggle */}
        {hasMore && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="mt-8 flex items-center gap-2 text-sm font-medium text-stone-500 dark:text-stone-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
          >
            <span>
              {showAll
                ? 'Show less'
                : `View ${filteredPublications.length - INITIAL_DISPLAY_COUNT} more`}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`}
            />
          </button>
        )}

        {/* Decorative bottom element */}
        <div className="mt-20 flex items-center justify-center gap-4">
          <div className="w-16 h-px bg-stone-300 dark:bg-stone-700" />
          <div className="w-2 h-2 rounded-full bg-teal-500" />
          <div className="w-16 h-px bg-stone-300 dark:bg-stone-700" />
        </div>
      </div>
    </section>
  );
}

export default MediaSection;
