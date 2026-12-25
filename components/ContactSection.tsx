import { useState, type CSSProperties, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { INQUIRY_TYPES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface FormState {
  name: string;
  organization: string;
  email: string;
  inquiryType: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  organization: '',
  email: '',
  inquiryType: INQUIRY_TYPES[0],
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const { ref, visible } = useReveal();

  const secretariatEmail = 'director.office@nalanda-institute.example';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(secretariatEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, official email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid institutional or professional email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setError('');
  };

  return (
    <section id="contact" className="bg-[#0B192C] text-[#FAF8F3] py-20 sm:py-28">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 lg:px-10 reveal-section ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Secretariat Information */}
          <div className="reveal-item lg:col-span-5" style={{ '--stagger-delay': '0ms' } as CSSProperties}>
            <p className="section-kicker text-[#DFC896] flex items-center gap-2">
              <span className="text-[#C5A467]">06.</span>
              <span>Correspondence &amp; Inquiries</span>
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-tight text-[#FAF8F3] leading-[1.12]">
              Office of the Director.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#CFD8E3] max-w-md">
              For convocation addresses, governing board invitations, research collaborations, or
              executive education requests, please correspond with Dr. Malhotra’s secretariat.
            </p>

            <dl className="mt-10 divide-y divide-[#FAF8F3]/12 border-t border-b border-[#FAF8F3]/12">
              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#DFC896]">
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Direct Secretariat</span>
                </dt>
                <dd className="mt-2 flex flex-wrap items-center gap-3">
                  <span className="text-sm text-[#FAF8F3] break-all">{secretariatEmail}</span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 border border-[#FAF8F3]/25 px-2.5 py-1 text-xs text-[#DFC896] hover:border-[#DFC896] transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#DFC896]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Campus Address</span>
                </dt>
                <dd className="num-ui mt-2 text-sm leading-relaxed text-[#CFD8E3]">
                  Chancellor’s Wing, Suite 204
                  <br />
                  Nalanda Institute of Governance &amp; Applied Research
                  <br />
                  Sadashivanagar, Bengaluru 560080, India
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-xs font-semibold tracking-wide text-[#DFC896]">
                  Response Protocol
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#CFD8E3]">
                  Academic and board correspondence is typically acknowledged within three working
                  days by the Executive Secretariat.
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Clean Executive Inquiry Form */}
          <div
            className="reveal-item lg:col-span-7 bg-[#FAF8F3] text-[#0B192C] p-7 sm:p-10 lg:p-12 border border-[#E5DDD0]"
            style={{ '--stagger-delay': '120ms' } as CSSProperties}
          >
            {submitted ? (
              <div className="py-10">
                <div className="inline-flex h-12 w-12 items-center justify-center bg-[#0B192C] text-[#DFC896]">
                  <Check className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-3xl font-medium text-[#0B192C]">
                  Inquiry prepared for Dr. Malhotra’s office.
                </h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-[#354457] max-w-lg">
                  Thank you, <span className="font-semibold">{form.name}</span>. Your message
                  regarding <span className="font-semibold">{form.inquiryType}</span> has been
                  recorded in this preview interface. Because this is a portfolio demonstration site,
                  no external email has been transmitted.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="bg-[#0B192C] px-6 py-3 text-xs font-semibold tracking-wide text-[#FAF8F3] hover:bg-[#132844] transition-colors"
                  >
                    Compose Another Inquiry
                  </button>
                  <a
                    href={`mailto:${secretariatEmail}?subject=${encodeURIComponent(
                      `${form.inquiryType} — ${form.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nOrganization: ${form.organization}\n\n${form.message}`
                    )}`}
                    className="border border-[#0B192C] px-6 py-3 text-xs font-semibold tracking-wide text-[#0B192C] hover:bg-[#F2ECE1] transition-colors"
                  >
                    Open in Email Client
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B192C]">
                    Formal Inquiry
                  </h3>
                  <p className="mt-1.5 text-sm text-[#526071]">
                    Complete the correspondence details below to initiate a briefing or invitation.
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="border border-[#8C2D19]/30 bg-[#8C2D19]/8 px-4 py-3 text-sm text-[#7A2312]"
                  >
                    {error}
                  </p>
                )}

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wide text-[#0B192C]"
                    >
                      Full Name <span className="text-[#87682E]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Prof. Meera Krishnan"
                      className="mt-2 w-full bg-white border border-[#D4CBB9] px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-[#7B8794] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold tracking-wide text-[#0B192C]"
                    >
                      Institution / Organization
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      value={form.organization}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, organization: e.target.value }))
                      }
                      placeholder="University or Policy Forum"
                      className="mt-2 w-full bg-white border border-[#D4CBB9] px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-[#7B8794] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-wide text-[#0B192C]"
                    >
                      Official Email <span className="text-[#87682E]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="name@university.edu"
                      className="mt-2 w-full bg-white border border-[#D4CBB9] px-3.5 py-2.5 text-sm text-[#0B192C] placeholder:text-[#7B8794] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold tracking-wide text-[#0B192C]"
                    >
                      Nature of Inquiry
                    </label>
                    <select
                      id="contact-type"
                      name="inquiryType"
                      value={form.inquiryType}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, inquiryType: e.target.value }))
                      }
                      className="mt-2 w-full bg-white border border-[#D4CBB9] px-3.5 py-2.5 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold tracking-wide text-[#0B192C]"
                  >
                    Message &amp; Context <span className="text-[#87682E]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Share relevant dates, forum background, or proposed collaboration scope..."
                    className="mt-2 w-full resize-y bg-white border border-[#D4CBB9] px-3.5 py-2.5 text-sm leading-relaxed text-[#0B192C] placeholder:text-[#7B8794] focus:border-[#0B192C] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-[#526071]">
                    Fields marked with <span className="text-[#87682E]">*</span> are required.
                  </p>
                  <button
                    type="submit"
                    className="btn-executive group inline-flex items-center justify-center gap-2 bg-[#0B192C] px-7 py-3.5 text-sm font-semibold text-[#FAF8F3] hover:bg-[#132844] whitespace-nowrap shrink-0"
                  >
                    <span>Send Inquiry</span>
                    <Send
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
