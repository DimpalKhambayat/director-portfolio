import type { CSSProperties } from 'react';
import { CREDENTIALS, MEDIA_ASSETS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { EditorialImage } from './EditorialImage';

export function AboutSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="about"
      className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5DDD0]"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-10 reveal-section ${
          visible ? 'is-visible' : ''
        }`}
      >
        {/* Section Heading */}
        <div className="max-w-3xl reveal-item" style={{ '--stagger-delay': '0ms' } as CSSProperties}>
          <p className="section-kicker text-[#87682E] flex items-center gap-2">
            <span className="text-[#A8874A]">01.</span>
            <span>About the Director</span>
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-[#0B192C] leading-[1.18]">
            A career dedicated to rigorous inquiry and resilient public institutions.
          </h2>
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Biography with Drop Cap & Senate Hall Figure */}
          <div className="lg:col-span-7 space-y-8">
            <div
              className="reveal-item space-y-6 text-[15px] sm:text-base leading-[1.82] text-[#2A3748] max-w-2xl num-ui"
              style={{ '--stagger-delay': '100ms' } as CSSProperties}
            >
              <p className="first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl sm:first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.86] first-letter:text-[#0B192C]">
                Over twenty-two years (2004–2026), this illustrative profile reflects a career at
                the intersection of empirical economics, university governance, and public
                leadership. Following degrees from St. Stephen’s College (1998), the London School
                of Economics (2000), and the University of Cambridge (PhD, 2004), Dr. Arjun
                Malhotra has guided academic institutions through deliberate renewal grounded in
                scholarly integrity.
              </p>

              <p>
                Appointed Director of the fictional Nalanda Institute of Governance &amp; Applied
                Research in 2021, he has strengthened interdisciplinary collaboration, established
                research labs in climate finance and digital governance, and coordinated a
                cumulative ₹120 Cr research grant and merit fellowship campaign across South Asia.
              </p>

              <p>
                Known for a calm, deliberative, and collegial leadership style, his work centers on
                transparent academic senates, sustained mentorship of early-career researchers, and
                constructive dialogue with policymakers across regional and international forums.
              </p>
            </div>

            <figure className="pt-4">
              <div className="group overflow-hidden border border-[#E5DDD0] bg-[#F2ECE1]">
                <div className="reveal-image" style={{ '--stagger-delay': '160ms' } as CSSProperties}>
                  <EditorialImage
                    src={MEDIA_ASSETS.senateHall}
                    alt="Curved oak-paneled university senate chamber with deep navy upholstered chairs and brass reading lamps beneath natural skylights"
                    fallbackTitle="Academic Senate Chamber"
                    fallbackSubtitle="Nalanda Institute of Governance & Applied Research"
                    className="img-hover-zoom aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#526071] num-ui">
                <span className="font-serif italic text-sm text-[#425265]">
                  Fig. 1 — Illustrative Academic Senate Chamber, modeled on the 2022–2026 Campus
                  Renewal Plan.
                </span>
                <span>Bengaluru Campus</span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Institutional Credentials Definition List */}
          <aside
            className="reveal-item lg:col-span-5 lg:sticky lg:top-24"
            style={{ '--stagger-delay': '180ms' } as CSSProperties}
          >
            <div className="border-t border-[#0B192C] pt-6">
              <h3 className="font-serif text-2xl font-medium text-[#0B192C]">
                Academic Profile &amp; Credentials
              </h3>
              <p className="mt-2 text-sm text-[#526071]">
                Summary of institutional appointments, doctoral lineage, and active board service.
              </p>

              <dl className="mt-8 divide-y divide-[#E5DDD0] border-t border-b border-[#E5DDD0] num-ui">
                {CREDENTIALS.map((item) => (
                  <div key={item.label} className="py-5">
                    <dt className="text-xs font-semibold tracking-[0.03em] text-[#87682E]">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-medium text-[#0B192C] leading-snug">
                      {item.value}
                    </dd>
                    {item.subvalue && (
                      <dd className="mt-1 text-sm text-[#526071] leading-relaxed">
                        {item.subvalue}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <a
                  href="#contact"
                  className="btn-executive inline-flex items-center justify-center border border-[#0B192C] px-6 py-3 text-xs font-semibold tracking-wide text-[#0B192C] hover:bg-[#0B192C] hover:text-[#FAF8F3] whitespace-nowrap"
                >
                  Request Full Curriculum Vitae
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
