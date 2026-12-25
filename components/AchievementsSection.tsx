import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  ACHIEVEMENT_MILESTONES,
  SELECTED_PUBLICATIONS,
  type MilestoneItem,
  type PublicationItem,
} from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

type AchievementsTab = 'milestones' | 'publications';

type ActiveModalItem =
  | { kind: 'milestone'; data: MilestoneItem }
  | { kind: 'publication'; data: PublicationItem };

export function AchievementsSection() {
  const [activeTab, setActiveTab] = useState<AchievementsTab>('milestones');
  const [selectedItem, setSelectedItem] = useState<ActiveModalItem | null>(null);
  const { ref, visible } = useReveal();

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="achievements"
      className="bg-[#F2ECE1] py-20 sm:py-28 border-b border-[#E5DDD0]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-10 reveal-section ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pb-10 border-b border-[#D9CFBE]">
          <div className="max-w-2xl">
            <p className="section-kicker text-[#87682E] flex items-center gap-2">
              <span className="text-[#A8874A]">04.</span>
              <span>Achievements &amp; Scholarship</span>
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-[#0B192C] leading-[1.18]">
              Illustrative impact in governance, funding, and scholarship.
            </h2>
            <p className="num-ui mt-2.5 text-sm text-[#526071]">
              Showing 4 representative works from 48 illustrative publications and key institutional
              milestones.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Achievements categories"
            className="inline-flex items-center bg-[#FAF8F3] p-1 border border-[#D9CFBE] self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'milestones'}
              onClick={() => setActiveTab('milestones')}
              className={`px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeTab === 'milestones'
                  ? 'bg-[#0B192C] text-[#FAF8F3]'
                  : 'text-[#425265] hover:text-[#0B192C]'
              }`}
            >
              Institutional Milestones
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'publications'}
              onClick={() => setActiveTab('publications')}
              className={`px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeTab === 'publications'
                  ? 'bg-[#0B192C] text-[#FAF8F3]'
                  : 'text-[#425265] hover:text-[#0B192C]'
              }`}
            >
              Selected Publications
            </button>
          </div>
        </div>

        {activeTab === 'milestones' ? (
          <div key="milestones" className="panel-enter mt-10 grid md:grid-cols-2 gap-6 lg:gap-8">
            {ACHIEVEMENT_MILESTONES.map((item, idx) => (
              <article
                key={item.id}
                style={{ '--stagger-delay': `${idx * 80}ms` } as CSSProperties}
                className="reveal-item card-lift group flex flex-col justify-between bg-[#FAF8F3] border border-[#E5DDD0] p-7 sm:p-9 hover:border-[#A8874A]"
              >
                <div>
                  <p className="num-ui text-xs text-[#526071] flex items-center gap-2">
                    <span className="font-semibold text-[#87682E]">{item.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </p>
                  <h3 className="mt-3.5 font-serif text-2xl sm:text-[26px] font-medium text-[#0B192C] leading-snug">
                    {item.title}
                  </h3>
                  <p className="num-ui mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#354457]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#E5DDD0] flex items-center justify-between gap-4">
                  <span className="text-xs text-[#526071] truncate">{item.attribution}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedItem({ kind: 'milestone', data: item })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:text-[#87682E] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Read brief</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div key="publications" className="panel-enter mt-4 divide-y divide-[#D9CFBE]">
            {SELECTED_PUBLICATIONS.map((pub, idx) => (
              <article
                key={pub.id}
                style={{ '--stagger-delay': `${idx * 70}ms` } as CSSProperties}
                className="reveal-item py-8 sm:py-9 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6"
              >
                <div className="lg:w-44 shrink-0">
                  <p className="num-ui text-base font-semibold tracking-[0.01em] text-[#0B192C]">
                    {pub.year}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#87682E]">{pub.format}</p>
                </div>

                <div className="flex-1 max-w-2xl">
                  <h3 className="font-serif text-2xl font-medium text-[#0B192C] leading-snug">
                    {pub.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#526071]">{pub.publisher}</p>
                  <p className="num-ui mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#354457]">
                    {pub.summary}
                  </p>
                </div>

                <div className="shrink-0 lg:self-center">
                  <button
                    type="button"
                    onClick={() => setSelectedItem({ kind: 'publication', data: pub })}
                    className="inline-flex items-center gap-1.5 border border-[#0B192C] px-4 py-2 text-xs font-semibold text-[#0B192C] transition-colors duration-150 hover:bg-[#0B192C] hover:text-[#FAF8F3] whitespace-nowrap"
                  >
                    <span>Citation &amp; Note</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          className="modal-backdrop-enter fixed inset-0 z-[60] flex items-center justify-center bg-[#071221]/70 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="modal-card-enter w-full max-w-xl bg-[#FAF8F3] border border-[#E5DDD0] p-7 sm:p-10 text-[#0B192C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <p className="num-ui text-xs text-[#526071] flex items-center gap-2">
                <span className="font-semibold text-[#87682E]">{selectedItem.data.year}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {selectedItem.kind === 'milestone'
                    ? selectedItem.data.category
                    : selectedItem.data.format}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close detail view"
                className="inline-flex h-9 w-9 items-center justify-center text-[#425265] hover:bg-[#F2ECE1] hover:text-[#0B192C] transition-colors"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <h3
              id="achievement-modal-title"
              className="mt-4 font-serif text-2xl sm:text-3xl font-medium leading-snug text-[#0B192C]"
            >
              {selectedItem.data.title}
            </h3>

            {selectedItem.kind === 'milestone' ? (
              <>
                <p className="mt-5 text-[15px] leading-[1.8] text-[#2A3748]">
                  {selectedItem.data.detail}
                </p>
                <p className="mt-6 pt-5 border-t border-[#E5DDD0] text-xs font-medium text-[#526071]">
                  Conferred / Documented by: {selectedItem.data.attribution}
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm font-medium text-[#526071]">
                  Published by {selectedItem.data.publisher}
                </p>
                <p className="mt-5 text-[15px] leading-[1.8] text-[#2A3748]">
                  {selectedItem.data.summary}
                </p>
                <div className="mt-6 bg-[#F2ECE1] border border-[#E5DDD0] p-4">
                  <p className="text-xs font-semibold text-[#87682E]">Bibliographic Citation</p>
                  <p className="num-ui mt-1.5 text-sm leading-relaxed text-[#1D2838]">
                    {selectedItem.data.citation}
                  </p>
                </div>
              </>
            )}

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="bg-[#0B192C] px-6 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#132844] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
