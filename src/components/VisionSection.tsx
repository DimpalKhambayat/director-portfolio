import type { CSSProperties } from 'react';
import { MEDIA_ASSETS, VISION_PILLARS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { EditorialImage } from './EditorialImage';

export function VisionSection() {
  const { ref, visible } = useReveal();

  return (
    <section id="vision" className="bg-[#0B192C] text-[#FAF8F3] py-20 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-10 reveal-section ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div
          className="reveal-item flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
          style={{ '--stagger-delay': '0ms' } as CSSProperties}
        >
          <div className="max-w-2xl">
            <p className="section-kicker text-[#DFC896] flex items-center gap-2">
              <span className="text-[#C5A467]">02.</span>
              <span>Leadership Vision</span>
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-[#FAF8F3] leading-[1.18]">
              Universities must remain sanctuaries of independent thought and engines of civic trust.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#CFD8E3] max-w-sm">
            An illustrative five-year strategic charter emphasizing intellectual autonomy, applied
            public relevance, and equitable global exchange.
          </p>
        </div>

        {/* Centered Editorial Pull Quote bounded by subtle horizontal hairlines */}
        <blockquote
          className="reveal-item my-14 sm:my-16 py-10 sm:py-12 border-t border-b border-[#C5A467]/30 text-center max-w-4xl mx-auto"
          style={{ '--stagger-delay': '100ms' } as CSSProperties}
        >
          <p className="font-serif italic text-xl sm:text-2xl lg:text-[30px] font-normal leading-[1.45] text-[#FAF8F3]">
            “True academic stewardship is measured not by the buildings erected during one’s tenure,
            but by the intellectual courage of the scholars and citizens who walk out of them.”
          </p>
          <footer className="mt-6 text-xs font-medium tracking-[0.03em] text-[#DFC896] num-ui">
            Dr. Arjun Malhotra · Illustrative Convocation Address, 2024
          </footer>
        </blockquote>

        {/* Architectural Quadrangle Feature */}
        <figure className="mb-14 sm:mb-16">
          <div className="group relative overflow-hidden border border-[#FAF8F3]/12 bg-[#071221]">
            <div className="reveal-image" style={{ '--stagger-delay': '140ms' } as CSSProperties}>
              <EditorialImage
                src={MEDIA_ASSETS.campusWide}
                alt="University research campus quadrangle at dusk featuring ivory limestone colonnades, a contemporary glass research pavilion, and a calm reflecting pool"
                fallbackTitle="Research Quadrangle"
                fallbackSubtitle="Interdisciplinary Humanities & Applied Sciences Precinct"
                className="img-hover-zoom aspect-[16/9] lg:aspect-[21/9] w-full object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071221]/80 via-[#071221]/25 to-transparent"
            />
            <div className="hidden sm:flex absolute inset-x-0 bottom-0 px-6 lg:px-8 py-5 items-center justify-between text-xs text-[#FAF8F3] num-ui">
              <span className="font-medium tracking-[0.02em]">
                Strategic Horizon 2025–2030 · Interdisciplinary Campus Masterplan
              </span>
              <span className="text-[#DFC896] font-medium">Four Strategic Pillars</span>
            </div>
          </div>
          <figcaption className="mt-3 text-xs text-[#CFD8E3] font-serif italic">
            Fig. 2 — Bridging archival humanities colonnades with contemporary policy research labs
            across the central reflecting courtyard.
          </figcaption>
        </figure>

        {/* 2x2 Strategic Pillars Grid with clean hairline separation */}
        <div className="grid md:grid-cols-2 border-t border-[#FAF8F3]/15">
          {VISION_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.number}
              style={{ '--stagger-delay': `${idx * 90}ms` } as CSSProperties}
              className={`reveal-item py-9 sm:py-11 border-b border-[#FAF8F3]/15 ${
                idx % 2 === 0 ? 'md:pr-10 lg:pr-14' : 'md:pl-10 lg:pl-14 md:border-l'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="num-ui text-xs font-semibold tracking-[0.08em] text-[#DFC896]">
                  {pillar.number}.
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-[#C5A467]/45" />
              </div>
              <h3 className="mt-3.5 font-serif text-2xl sm:text-[26px] font-medium text-[#FAF8F3] leading-snug">
                {pillar.title}
              </h3>
              <p className="mt-3.5 text-[15px] leading-[1.75] text-[#CFD8E3] max-w-lg">
                {pillar.summary}
              </p>
              <p className="num-ui mt-5 pt-4 border-t border-[#FAF8F3]/10 text-xs font-medium text-[#DFC896]">
                {pillar.focus}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
