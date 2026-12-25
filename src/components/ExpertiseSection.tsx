import { useState, type CSSProperties } from 'react';
import { Minus, Plus } from 'lucide-react';
import { EXPERTISE_DOMAINS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function ExpertiseSection() {
  const [expandedId, setExpandedId] = useState<string>('governance');
  const { ref, visible } = useReveal();

  const toggleDomain = (id: string) => {
    setExpandedId((current) => (current === id ? '' : id));
  };

  return (
    <section
      id="expertise"
      className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5DDD0]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-10 reveal-section ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-12 border-b border-[#E5DDD0]">
          <div className="max-w-2xl">
            <p className="section-kicker text-[#87682E] flex items-center gap-2">
              <span className="text-[#A8874A]">05.</span>
              <span>Domains of Expertise</span>
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-[#0B192C] leading-[1.18]">
              Executive counsel, scholarship, and institutional architecture.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#526071] max-w-sm">
            Select any domain below to inspect advisory frameworks, keynote themes, and documented
            outcomes.
          </p>
        </div>

        {/* Clean 2-Column Interactive Domain List */}
        <div className="divide-y divide-[#E5DDD0] border-b border-[#E5DDD0]">
          {EXPERTISE_DOMAINS.map((domain, idx) => {
            const isOpen = expandedId === domain.id;
            return (
              <div
                key={domain.id}
                style={{ '--stagger-delay': `${Math.min(idx * 65, 320)}ms` } as CSSProperties}
                className="reveal-item transition-colors duration-200"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`expertise-panel-${domain.id}`}
                  onClick={() => toggleDomain(domain.id)}
                  className="w-full py-7 sm:py-8 flex items-start justify-between gap-6 text-left group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 flex-1">
                    <span className="num-ui text-xs font-semibold tracking-[0.08em] text-[#A8874A] shrink-0 sm:w-10">
                      {domain.index}.
                    </span>
                    <div className="flex-1 max-w-3xl">
                      <h3 className="font-serif text-2xl sm:text-[27px] font-medium text-[#0B192C] group-hover:text-[#87682E] transition-colors leading-snug">
                        {domain.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#425265]">
                        {domain.summary}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-10 w-10 items-center justify-center border border-[#E5DDD0] text-[#0B192C] group-hover:border-[#0B192C] transition-colors shrink-0"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={1.75} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={1.75} />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`expertise-panel-${domain.id}`}
                    className="panel-enter pb-9 sm:pl-[72px] grid md:grid-cols-2 gap-8 lg:gap-12"
                  >
                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-[#87682E]">
                        Advisory &amp; Governance Frameworks
                      </h4>
                      <ul className="mt-3.5 space-y-2.5">
                        {domain.frameworks.map((framework) => (
                          <li
                            key={framework}
                            className="text-sm leading-relaxed text-[#2A3748] pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:h-px before:w-2.5 before:bg-[#A8874A]"
                          >
                            {framework}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between gap-6">
                      <div>
                        <h4 className="text-xs font-semibold tracking-wide text-[#87682E]">
                          Representative Keynote Themes
                        </h4>
                        <ul className="mt-3.5 space-y-2.5">
                          {domain.keynotes.map((topic) => (
                            <li
                              key={topic}
                              className="font-serif italic text-lg leading-snug text-[#0B192C]"
                            >
                              “{topic}”
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="num-ui pt-4 border-t border-[#E5DDD0] text-xs font-medium text-[#526071]">
                        {domain.impactNote}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
