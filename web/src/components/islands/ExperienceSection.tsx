import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Role {
  id: string;
  title: string;
  organization: string;
  description?: string;
  startDate?: string | null;
  endDate?: string | null;
  isCurrent: boolean;
  featured: boolean;
  order?: number;
}

interface Education {
  id: string;
  degree: string;
  institution: string;
  year: number | null;
  inProgress?: boolean;
}

interface ExperienceProps {
  roles: Role[];
  education: Education[];
}

function formatDateRange(startDate?: string | null, endDate?: string | null): string | null {
  const formatDate = (date: string) => {
    const [year, month] = date.split('-');
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  if (!startDate) return null;
  const start = formatDate(startDate);
  const end = endDate ? formatDate(endDate) : 'Present';
  return `${start} — ${end}`;
}

function RoleCard({
  role,
  defaultExpanded = false,
}: {
  role: Role;
  defaultExpanded?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="group border-l-2 border-stone-200 dark:border-stone-700 pl-6 py-4 hover:border-teal-400 dark:hover:border-teal-500 transition-colors">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left flex items-start justify-between gap-4"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
              {role.organization}
            </h3>
            {role.isCurrent && (
              <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300 rounded">
                Present
              </span>
            )}
          </div>
          <p className="text-stone-600 dark:text-stone-400 mt-0.5">
            {role.title}
          </p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-stone-400 dark:text-stone-500 flex-shrink-0 mt-1 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        className={`overflow-hidden transition-all duration-200 ease-out ${
          isExpanded ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}
      >
        {role.description && (
          <p className="text-stone-600 dark:text-stone-400 leading-relaxed">
            {role.description}
          </p>
        )}
        {formatDateRange(role.startDate, role.endDate) && (
          <p className="text-sm text-stone-500 dark:text-stone-500 mt-3">
            {formatDateRange(role.startDate, role.endDate)}
          </p>
        )}
      </div>
    </div>
  );
}

export function ExperienceSection({ roles, education }: ExperienceProps) {
  const [showAll, setShowAll] = useState(false);

  const sortedRoles = [...roles].sort((a, b) => {
    // 1. Featured first
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    // 2. Current/Present roles
    if (a.isCurrent && !b.isCurrent) return -1;
    if (!a.isCurrent && b.isCurrent) return 1;
    // 3. Order ascending
    const orderA = a.order ?? 999;
    const orderB = b.order ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    // 4. Date descending
    return (b.startDate ?? '').localeCompare(a.startDate ?? '');
  });

  const sortedEducation = [...education].sort((a, b) => {
    if (a.inProgress && !b.inProgress) return -1;
    if (!a.inProgress && b.inProgress) return 1;
    return (b.year ?? 0) - (a.year ?? 0);
  });

  const featuredRoles = sortedRoles.filter((role) => role.featured);
  const otherRoles = sortedRoles.filter((role) => !role.featured);

  return (
    <section id="experience" className="py-20 px-6 md:py-32">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="mb-12 md:mb-16">
          <div className="inline-block">
            <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-teal-600 dark:text-teal-400">
              Experience
            </h2>
            <div className="mt-3 w-full h-0.5 bg-teal-500" />
          </div>
        </div>

        {/* Featured roles */}
        <div className="space-y-2">
          {featuredRoles.map((role) => (
            <RoleCard key={role.id} role={role} defaultExpanded={true} />
          ))}
        </div>

        {/* Other roles (hidden by default) */}
        {otherRoles.length > 0 && (
          <>
            <div
              className={`overflow-hidden transition-all duration-300 ease-out ${
                showAll ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="space-y-2 mt-2">
                {otherRoles.map((role) => (
                  <RoleCard key={role.id} role={role} defaultExpanded={false} />
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-8 flex items-center gap-2 text-sm font-medium text-stone-500 dark:text-stone-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
            >
              <span>
                {showAll ? 'Show less' : `Show ${otherRoles.length} more roles`}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`}
              />
            </button>
          </>
        )}

        {/* Education section */}
        <div className="mt-20 pt-12 border-t border-stone-200 dark:border-stone-800">
          <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-stone-500 dark:text-stone-400 mb-8">
            Education
          </h3>
          <ul className="space-y-4">
            {sortedEducation.map((edu) => (
              <li
                key={edu.id}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
              >
                <div>
                  <span className="text-stone-900 dark:text-stone-100 font-medium">
                    {edu.degree}
                  </span>
                  {edu.inProgress && (
                    <span className="ml-2 text-xs text-amber-600 dark:text-amber-400">
                      In Progress
                    </span>
                  )}
                </div>
                <div className="text-stone-500 dark:text-stone-400 text-sm">
                  {edu.institution}
                  {edu.year && <span className="ml-2">· {edu.year}</span>}
                </div>
              </li>
            ))}
          </ul>
        </div>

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

export default ExperienceSection;
