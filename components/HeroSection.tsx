import type { CSSProperties } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_METRICS, MEDIA_ASSETS, type MetricItem } from '../data/portfolioData';
import { useCountUp } from '../hooks/useCountUp';
import { useReveal } from '../hooks/useReveal';
import { EditorialImage } from './EditorialImage';

function parseMetricValue(raw: string): { prefix: string; target: number; suffix: string } {
  const match = raw.match(/^([^\d]*)(\d+)(.*)$/);
  if (!match) {
    return { prefix: '', target: 0, suffix: raw };
  }
  return {
    prefix: match[1],
    target: Number(match[2]),
    suffix: match[3],
  };
}

interface AnimatedMetricCellProps {
  metric: MetricItem;
  active: boolean;
  index: number;
}

function AnimatedMetricCell({ metric, active, index }: AnimatedMetricCellProps) {
  const { prefix, target, suffix } = parseMetricValue(metric.value);
  const count = useCountUp({
    target,
    active,
    duration: 1050,
    delay: index * 90,
  });

  return (
    <div
      style={{ '--stagger-delay': `${index * 80}ms` } as CSSProperties}
      className="reveal-item flex flex-col py-8 sm:py-9 sm:px-6 lg:px-8 first:sm:pl-0 last:sm:pr-0"
    >
      <dd
        aria-label={metric.value}
        className="num-display text-[32px] sm:text-[36px] lg:text-[38px] font-medium leading-[1.1] tracking-[-0.015em] text-[#0B192C]"
      >
        {target > 0 ? `${prefix}${count}${suffix}` : metric.value}
      </dd>
      <dt className="num-ui mt-2 text-[13px] font-semibold tracking-[0.015em] text-[#87682E]">
        {metric.label}
      </dt>
      <p className="num-ui mt-1.5 text-xs leading-[1.6] text-[#526071] max-w-[26ch]">
        {metric.detail}
      </p>
    </div>
  );
}

export function HeroSection() {
  const { ref: statsRef, visible: statsVisible } = useReveal(0.2);

  return (
    <section id="home" className="pt-16 bg-[#0B192C] text-[#FAF8F3]">
      {/* Executive Split-Screen Hero */}
      <div className="grid lg:grid-cols-12 items-stretch min-h-[640px] lg:min-h-[700px]">
        {/* Left Column: Authoritative Editorial Typography */}
        <div className="lg:col-span-7 flex flex-col justify-between px-6 sm:px-10 lg:px-14 xl:pl-20 xl:pr-14 py-14 sm:py-16 lg:py-20 bg-[#0B192C]">
          <div className="max-w-2xl">
            <p className="hero-stagger text-xs sm:text-[13px] font-medium tracking-wide text-[#DFC896] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Academic Director</span>
              <span aria-hidden="true" className="text-[#C5A467]/60">·</span>
              <span>Institutional Governance</span>
              <span aria-hidden="true" className="text-[#C5A467]/60">·</span>
              <span>Bengaluru &amp; Oxford</span>
            </p>

            <h1 className="hero-stagger hero-delay-1 mt-6 font-serif font-medium text-[#FAF8F3] leading-[1.14] tracking-tight text-[clamp(2.2rem,3.8vw,3.5rem)]">
              Advancing enduring scholarship and purposeful academic leadership.
            </h1>

            <p className="hero-stagger hero-delay-2 mt-7 text-[15px] sm:text-base leading-[1.75] text-[#CFD8E3] max-w-xl">
              Dr. Arjun Malhotra is a fictional academic profile depicting the Director and Chair
              Professor of Institutional Governance at the Nalanda Institute of Governance &amp;
              Applied Research. Across twenty-two years (2004–2026), his illustrative career spans
              higher education leadership, research ecosystems, and global university partnerships.
            </p>

            <div className="hero-stagger hero-delay-3 mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#vision"
                className="btn-executive group inline-flex items-center justify-center gap-2.5 bg-[#C5A467] px-7 py-3.5 text-sm font-semibold text-[#0B192C] hover:bg-[#DFC896] whitespace-nowrap shrink-0"
              >
                <span>Explore Leadership Vision</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#journey"
                className="group relative inline-flex items-center gap-2 pb-1 text-sm font-medium text-[#FAF8F3] transition-colors duration-200 hover:text-[#DFC896] whitespace-nowrap shrink-0"
              >
                <span>Professional Journey</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="nav-underline nav-underline-active absolute left-0 right-0 bottom-0 h-px bg-[#DFC896]/55 group-hover:bg-[#DFC896]"
                />
              </a>
            </div>
          </div>

          {/* Quiet Academic Attribution */}
          <div className="hero-stagger hero-delay-4 mt-14 pt-6 border-t border-[#FAF8F3]/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#CFD8E3] num-ui">
            <span className="font-medium text-[#FAF8F3]">PhD, Development Economics (2004)</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C5A467]/50">·</span>
            <span>22 Years in Higher Education</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#C5A467]/50">·</span>
            <span>Illustrative Executive Profile</span>
          </div>
        </div>

        {/* Right Column: Full-Height Executive Portrait with Gentle Reveal & Zoom */}
        <div className="group lg:col-span-5 relative bg-[#071221] border-t lg:border-t-0 lg:border-l border-[#C5A467]/25 overflow-hidden min-h-[420px] sm:min-h-[520px] lg:min-h-0">
          <div className="hero-portrait-reveal h-full w-full">
            <EditorialImage
              src={MEDIA_ASSETS.directorPortrait}
              alt="Portrait of Dr. Arjun Malhotra, Academic Director, seated in his wood-paneled university study wearing a deep navy suit and tortoise-shell spectacles"
              fallbackTitle="Dr. Arjun Malhotra"
              fallbackSubtitle="Director & Chair Professor · Nalanda Institute of Governance & Applied Research"
              loading="eager"
              className="img-hover-zoom h-full w-full object-cover object-top"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#071221]/92 via-[#071221]/45 to-transparent"
          />
          <div className="hero-stagger hero-delay-4 absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-serif text-lg sm:text-xl font-medium text-[#FAF8F3] leading-tight">
                Office of the Director
              </p>
              <p className="mt-1 text-xs text-[#DFC896] tracking-wide">
                Nalanda Institute · Bengaluru
              </p>
            </div>
            <p className="text-xs font-medium tracking-[0.02em] text-[#CFD8E3] num-ui shrink-0">
              2021–Present
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Executive Metrics Bar with Smooth Count-Up */}
      <div className="bg-[#FAF8F3] text-[#0B192C] border-b border-[#E5DDD0]">
        <div
          ref={statsRef}
          className={`mx-auto max-w-7xl px-6 lg:px-10 ${statsVisible ? 'is-visible' : ''}`}
        >
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5DDD0]">
            {HERO_METRICS.map((metric, idx) => (
              <AnimatedMetricCell
                key={metric.label}
                metric={metric}
                active={statsVisible}
                index={idx}
              />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
