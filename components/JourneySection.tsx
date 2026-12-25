import { useState, type CSSProperties } from 'react';
import { JOURNEY_ENTRIES, type JourneyCategory } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const FILTERS: { id: JourneyCategory; label: string }[] = [
  { id: 'all', label: 'All Appointments' },
  { id: 'executive', label: 'Executive Roles' },
  { id: 'advisory', label: 'Advisory & Visiting' },
];

export function JourneySection() {
  const [activeFilter, setActiveFilter] = useState<JourneyCategory>('all');
  const { ref, visible } = useReveal();

  const filteredEntries =
    activeFilter === 'all'
      ? JOURNEY_ENTRIES
      : JOURNEY_ENTRIES.filter((entry) => entry.category === activeFilter);

  return (
    <section
      id="journey"
      className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5DDD0]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-10 reveal-section ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pb-10 border-b border-[#E5DDD0]">
          <div className="max-w-2xl">
            <p className="section-kicker text-[#87682E] flex items-center gap-2">
              <span className="text-[#A8874A]">03.</span>
              <span>Professional Journey</span>
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-[#0B192C] leading-[1.18]">
              Twenty-two years of academic appointments{' '}
              <span className="num-display font-medium">(2004–2026)</span>.
            </h2>
            <p className="num-ui mt-3 text-sm text-[#526071] leading-relaxed">
              Four sequential full-time roles total exactly 22 years (5 + 6 + 6 + 5). Advisory and
              visiting fellowships were held concurrently and are labeled accordingly.
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter career appointments"
            className="inline-flex flex-wrap items-center bg-[#F2ECE1] p-1 border border-[#E5DDD0] self-start md:self-auto"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 sm:px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    selected
                      ? 'bg-[#0B192C] text-[#FAF8F3]'
                      : 'text-[#425265] hover:text-[#0B192C]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chronological Timeline Entries */}
        <ol className="panel-enter relative divide-y divide-[#E5DDD0]" key={activeFilter}>
          {filteredEntries.map((entry, idx) => (
            <li
              key={entry.id}
              style={{ '--stagger-delay': `${Math.min(idx * 70, 320)}ms` } as CSSProperties}
              className="reveal-item py-8 sm:py-10 grid lg:grid-cols-12 gap-5 lg:gap-10 items-start"
            >
              {/* Date & Metadata Column (Inter lining tabular numerals) */}
              <div className="lg:col-span-3 border-l border-[#C5A467] pl-4 sm:pl-5 py-0.5">
                <p className="num-ui text-[15px] sm:text-base font-semibold tracking-[0.01em] text-[#0B192C]">
                  {entry.period}
                </p>
                <p className="num-ui mt-1.5 text-xs text-[#526071] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-semibold text-[#87682E]">{entry.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{entry.duration}</span>
                </p>
                <p className="mt-1 text-xs text-[#526071]">{entry.location}</p>
              </div>

              {/* Role, Institution & Summary */}
              <div className="lg:col-span-9 max-w-3xl">
                <h3 className="font-serif text-2xl sm:text-[27px] font-medium text-[#0B192C] leading-[1.24]">
                  {entry.role}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#425265]">{entry.institution}</p>
                <p className="num-ui mt-4 text-[15px] leading-[1.75] text-[#2A3748]">
                  {entry.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#E5DDD0]/80 pt-4">
                  {entry.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="num-ui text-sm leading-relaxed text-[#425265] pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:h-px before:w-2.5 before:bg-[#A8874A]"
                    >
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
