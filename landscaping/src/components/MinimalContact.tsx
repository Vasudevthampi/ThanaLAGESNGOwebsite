import React, { useEffect, useRef, useState } from 'react';
import { Phone, MessageCircle, MapPin, Check, CheckCircle, ArrowRight, ChevronDown, Mail } from 'lucide-react';

interface MinimalContactProps {
  initialNotes?: string;
}

const districtOptions = [
  { value: 'Thiruvananthapuram', label: 'Thiruvananthapuram (Head Office)' },
  { value: 'Kollam', label: 'Kollam' },
  { value: 'Pathanamthitta', label: 'Pathanamthitta' },
  { value: 'Alappuzha', label: 'Alappuzha' },
  { value: 'Kottayam', label: 'Kottayam' },
  { value: 'Idukki', label: 'Idukki' },
  { value: 'Ernakulam / Kochi', label: 'Ernakulam / Kochi' },
  { value: 'Thrissur', label: 'Thrissur' },
  { value: 'Palakkad', label: 'Palakkad' },
  { value: 'Malappuram', label: 'Malappuram' },
  { value: 'Kozhikode', label: 'Kozhikode / Calicut' },
  { value: 'Wayanad', label: 'Wayanad' },
  { value: 'Kannur', label: 'Kannur' },
  { value: 'Kasaragod', label: 'Kasaragod' },
  { value: 'other', label: 'Other' },
] as const;

const propertyTypeOptions = [
  { value: 'villa', label: 'Residential Villa / Grounds' },
  { value: 'courtyard', label: 'Internal Courtyard Lightwell' },
  { value: 'terrace', label: 'Rooftop / Sky Garden' },
  { value: 'estate', label: 'Sprawling Estate / Resort' },
  { value: 'commercial', label: 'Commercial / Institutional Campus' },
] as const;

const timelineOptions = [
  { value: 'immediate', label: 'Immediate (Ready to break ground)' },
  { value: '1_month', label: 'Within 1–2 Months' },
  { value: '3_months', label: 'Next 3–6 Months (Planning phase)' },
  { value: 'architectural_collab', label: 'Architect Inquiring for Client' },
] as const;

export const MinimalContact: React.FC<MinimalContactProps> = ({ initialNotes = '' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Thiruvananthapuram');
  const [propertyType, setPropertyType] = useState('villa');
  const [timeline, setTimeline] = useState('1_month');
  const [notes, setNotes] = useState(initialNotes);
  const [submitted, setSubmitted] = useState(false);
  const [districtOpen, setDistrictOpen] = useState(false);
  const [activeDistrictIndex, setActiveDistrictIndex] = useState(0);
  const districtSelectRef = useRef<HTMLDivElement>(null);
  const selectedDistrictIndex = Math.max(
    0,
    districtOptions.findIndex((option) => option.value === district),
  );

  useEffect(() => {
    setNotes(initialNotes);
    setSubmitted(false);
  }, [initialNotes]);

  useEffect(() => {
    if (!districtOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!districtSelectRef.current?.contains(event.target as Node)) {
        setDistrictOpen(false);
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [districtOpen]);

  const handleDistrictKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      if (!districtOpen) {
        setActiveDistrictIndex(selectedDistrictIndex);
        setDistrictOpen(true);
        return;
      }
      setActiveDistrictIndex(
        (index) => (index + direction + districtOptions.length) % districtOptions.length,
      );
      return;
    }

    if (event.key === 'Home' && districtOpen) {
      event.preventDefault();
      setActiveDistrictIndex(0);
      return;
    }
    if (event.key === 'End' && districtOpen) {
      event.preventDefault();
      setActiveDistrictIndex(districtOptions.length - 1);
      return;
    }
    if (event.key === 'Escape' && districtOpen) {
      event.preventDefault();
      setDistrictOpen(false);
      return;
    }
    if (event.key === 'Tab' && districtOpen) {
      setDistrictOpen(false);
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (districtOpen) {
        setDistrict(districtOptions[activeDistrictIndex].value);
        setDistrictOpen(false);
      } else {
        setActiveDistrictIndex(selectedDistrictIndex);
        setDistrictOpen(true);
      }
    }
  };

  const whatsappMessage = notes.trim()
    ? `Hello Thanal Landscapes!\n\n${notes.trim()}`
    : 'Hello Thanal Landscapes, I would like to discuss a landscaping project.';
  const whatsappUrl = `https://wa.me/919446394165?text=${encodeURIComponent(whatsappMessage)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    // Compose WhatsApp message directly to official number +91 9446394165
    const msg = encodeURIComponent(
      `Hello Thanal Landscapes!\nMy name is ${name}.\nEmail: ${email}\nContact Phone: ${phone}\nDistrict/Location: ${district}, Kerala\nProperty Category: ${propertyTypeOptions.find((option) => option.value === propertyType)?.label}\nExpected Timeline: ${timelineOptions.find((option) => option.value === timeline)?.label}\nInquiry Notes: ${notes || 'I would like to schedule a site consultation for our landscape and garden.'}`
    );

    // Open WhatsApp
    window.open(`https://wa.me/919446394165?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="inquire" className="py-16 sm:py-24 bg-[#faf9f6] dark:bg-[#121312] border-t border-stone-200/80 dark:border-stone-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="contact-kicker mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <MapPin className="h-3.5 w-3.5" />
            <span>Landscape consultation · Kerala</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#142318] dark:text-stone-100">
            Consult With Thanal Landscapes
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-2 font-serif italic">
            &ldquo;A canopy to protect the nature.&rdquo; · (A VHSS Passed Outs Venture)
          </p>
        </div>

        <div className="contact-shell rounded-[1.75rem] border p-4 shadow-[0_24px_70px_rgba(31,58,44,0.10)] sm:p-7 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="office-panel lg:col-span-5 space-y-6 rounded-2xl p-6 sm:p-7">
              <div>
                <p className="office-eyebrow text-[10px] font-bold uppercase tracking-[0.18em]">Thanal Landscapes · Kerala</p>
                <h3 className="office-heading mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                  Head office <span className="office-heading-amp">&amp;</span> operations
                </h3>
                <p className="office-copy mt-3 text-xs leading-6 sm:text-sm">
                  From the first site visit to the finishing details, our team works across Kerala to create thoughtful outdoor spaces.
                </p>
                <p className="office-copy mt-3 text-xs leading-6 sm:text-sm">
                  Every project begins with a 90-minute on-site microclimate appraisal. Our landscape architects assess natural water flows, solar exposure, native soil composition, and existing tree root networks.
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="office-contact-link group flex items-center justify-between rounded-xl border p-3.5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="office-contact-icon h-5 w-5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">WhatsApp</div>
                      <div className="office-contact-detail mt-0.5 text-[11px] font-mono">+91 9446394165</div>
                    </div>
                  </div>
                  <ArrowRight className="office-contact-icon h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="tel:+919446394165"
                  className="office-contact-link group flex items-center justify-between rounded-xl border p-3.5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="office-contact-icon h-5 w-5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">Call the office</div>
                      <div className="office-contact-detail mt-0.5 text-[11px] font-mono">+91 9446394165</div>
                    </div>
                  </div>
                  <ArrowRight className="office-contact-icon h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=thanaltvm%40gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="office-contact-link group flex items-center justify-between rounded-xl border p-3.5 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="office-contact-icon h-5 w-5 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">Email</div>
                      <div className="office-contact-detail mt-0.5 text-[11px] font-mono">thanaltvm@gmail.com</div>
                    </div>
                  </div>
                  <ArrowRight className="office-contact-icon h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

              </div>

              <div className="office-address flex items-start gap-3 border-t pt-5 text-xs">
                <MapPin className="office-contact-icon mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <div className="font-semibold">Visit our head office</div>
                  <div className="mt-1">Thanal Landscapes · Anra 22, Kaimanam P.O.</div>
                  <div>Thiruvananthapuram, Kerala – 695040</div>
                  <div className="office-contact-detail mt-2 text-[10px]">Serving all 14 districts across Kerala</div>
                </div>
              </div>

              <p className="office-privacy-note">
                <strong>Confidential Site Audit:</strong> We respect residential
                privacy. All architectural site visits and cadastral drawings
                remain strictly confidential.
              </p>
              <p className="office-service-areas">
                Kerala · Karnataka · Tamil Nadu
              </p>
            </div>

            <div className="inquiry-panel lg:col-span-7 rounded-2xl border p-6 sm:p-8 lg:p-9">
              {submitted ? (
                <div className="text-center py-10 space-y-3">
                  <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100">
                    Consultation Request Prepared
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-sm mx-auto">
                    Your details were dispatched to WhatsApp (<span className="font-mono font-semibold">+91 9446394165</span>). If the chat did not open automatically, tap the WhatsApp button on the left or call us directly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-emerald-700 dark:text-emerald-400 underline font-semibold cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="inquiry-heading font-serif text-2xl font-semibold">
                      Tell us about your project
                    </h3>
                    <p className="inquiry-copy mt-2 text-xs leading-5 sm:text-sm">
                      Share a few details and our team will get in touch to discuss a site visit and estimate.
                    </p>
                    <p className="inquiry-copy mt-2 text-xs leading-5 sm:text-sm">
                      Please provide your property location and goals so our team can prepare initial topographical notes before calling.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-name" className="inquiry-label mb-1 block text-xs font-semibold">
                        Your Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        placeholder="e.g. Arun Nair"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      />
                    </div>

                    <div>
                      <label htmlFor="inquiry-email" className="inquiry-label mb-1 block text-xs font-semibold">
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        placeholder="suresh@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="inquiry-phone" className="inquiry-label mb-1 block text-xs font-semibold">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        placeholder="e.g. +91 94463 94165"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      />
                    </div>

                    <div>
                      <label htmlFor="district-select" className="inquiry-label mb-1 block text-xs font-semibold">
                        Site Location / District
                      </label>
                      <div ref={districtSelectRef} className="district-select">
                        <button
                          id="district-select"
                          type="button"
                          role="combobox"
                          aria-haspopup="listbox"
                          aria-expanded={districtOpen}
                          aria-controls="district-options"
                          aria-activedescendant={
                            districtOpen ? `district-option-${activeDistrictIndex}` : undefined
                          }
                          onClick={() => {
                            setActiveDistrictIndex(selectedDistrictIndex);
                            setDistrictOpen((open) => !open);
                          }}
                          onKeyDown={handleDistrictKeyDown}
                          className="district-select-trigger"
                        >
                          <span>
                            {districtOptions[selectedDistrictIndex].label}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform ${
                              districtOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {districtOpen && (
                          <div
                            id="district-options"
                            role="listbox"
                            aria-label="Site location or district"
                            className="district-select-list"
                          >
                            {districtOptions.map((option, index) => (
                              <button
                                key={option.value}
                                id={`district-option-${index}`}
                                type="button"
                                role="option"
                                aria-selected={district === option.value}
                                tabIndex={-1}
                                onMouseEnter={() => setActiveDistrictIndex(index)}
                                onClick={() => {
                                  setDistrict(option.value);
                                  setDistrictOpen(false);
                                }}
                                className={`district-select-option ${
                                  activeDistrictIndex === index ? 'is-active' : ''
                                }`}
                              >
                                <span>{option.label}</span>
                                {district === option.value && (
                                  <Check className="h-4 w-4" aria-hidden="true" />
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="property-type" className="inquiry-label mb-1 block text-xs font-semibold">
                        Property Category
                      </label>
                      <select
                        id="property-type"
                        value={propertyType}
                        onChange={(event) => setPropertyType(event.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      >
                        {propertyTypeOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="project-timeline" className="inquiry-label mb-1 block text-xs font-semibold">
                        Expected Timeline
                      </label>
                      <select
                        id="project-timeline"
                        value={timeline}
                        onChange={(event) => setTimeline(event.target.value)}
                        className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                      >
                        {timelineOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="inquiry-label mb-1 block text-xs font-semibold">
                      Project Notes &amp; Approximate Area
                    </label>
                    <p className="inquiry-copy mb-2 text-xs leading-5">
                      Project Vision, Footprint &amp; Specific Inquiries: Tell us about the space, terrain condition, whether civil house construction is complete, and any preference for water features, pergolas, or specific tree varieties.
                    </p>
                    <textarea
                      rows={3}
                      placeholder="e.g. 1,500 sq.ft front lawn with natural stepping stones, perimeter palms, and courtyard terracotta urns..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="contact-input w-full rounded-xl border px-3.5 py-3 text-xs focus:outline-none focus:ring-2"
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit flex w-full items-center justify-center gap-2 rounded-full px-4 py-3.5 text-xs font-bold text-white shadow-sm transition-colors"
                  >
                    <span>Send enquiry on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="inquiry-footnote flex flex-col gap-1 pt-1 text-[11px] sm:flex-row sm:items-center sm:justify-between">
                    <span>We’ll follow up to discuss your site and project needs.</span>
                    <span>+91 9446394165</span>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
