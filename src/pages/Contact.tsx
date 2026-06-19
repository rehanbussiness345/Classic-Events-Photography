import { useState } from "react";
import { Container, Reveal, SectionHeading } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { WhatsAppButton, WhatsAppIcon } from "../components/WhatsApp";
import { studio, whatsappLink } from "../data/studio";

const contactItems = [
  {
    icon: "💬",
    label: "WhatsApp",
    value: studio.whatsappDisplay,
    href: whatsappLink("Hello Classic Events Photography! I'd like to enquire about a booking."),
  },
  { icon: "📞", label: "Call Us", value: studio.team[0].phone, href: `tel:${studio.team[0].phone.replace(/\s/g, "")}` },
  { icon: "✉️", label: "Email", value: studio.email, href: `mailto:${studio.email}` },
  { icon: "📍", label: "Studio", value: studio.location, href: "https://www.google.com/maps?q=Mehdipatnam,Hyderabad" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "Wedding Photography", date: "", message: "" });

  const buildMessage = () => {
    return `Hello Classic Events Photography!%0A%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0AEvent Date: ${form.date || "Not sure"}%0A%0A${form.message}`;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/${studio.whatsapp}?text=${buildMessage()}`, "_blank");
  };

  const services = [
    "Wedding Photography", "Pre-Wedding Shoot", "Engagement", "Maternity",
    "Baby & Birthday", "Event Photography", "Fashion & Portrait",
    "Commercial & Product", "Drone & Cinematic Video", "Reels & Social Content",
  ];

  return (
    <>
      <PageHero
        crumb="Contact"
        title="Let's Connect"
        subtitle="Ready to book or have a question? We're just a message away."
        image="https://images.pexels.com/photos/30372650/pexels-photo-30372650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900"
      />

      {/* Contact cards */}
      <section className="section-py bg-white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Get In Touch"
              title="Reach Us Anytime"
              description={`${studio.hours}. The fastest way to reach us is on WhatsApp.`}
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {contactItems.map((c, i) => (
              <Reveal key={c.label} delay={i * 60}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full rounded-2xl border border-gray-100 bg-[#faf7f2] p-8 text-center hover:shadow-xl hover:shadow-gray-100 hover:border-[#d4a373]/40 transition-all"
                >
                  <div className="h-14 w-14 mx-auto grid place-items-center rounded-xl bg-white text-2xl shadow-sm">
                    {c.icon}
                  </div>
                  <p className="eyebrow text-[#d4a373] mt-5">{c.label}</p>
                  <p className="text-[#1f2937] text-sm mt-2 break-words">{c.value}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Form + Map */}
      <section className="pb-24 bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-6 items-stretch">
            <Reveal>
              <div className="rounded-2xl bg-[#111827] p-8 md:p-10 h-full">
                <h3 className="font-serif text-3xl text-white font-600">Send An Enquiry</h3>
                <p className="text-white/60 text-sm mt-2">
                  Fill in your details and we'll continue the conversation on WhatsApp.
                </p>
                <form onSubmit={submit} className="mt-8 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <input
                      required
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-lg bg-white/[0.06] border border-white/15 px-4 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#d4a373]"
                    />
                    <input
                      required
                      placeholder="Phone Number"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-lg bg-white/[0.06] border border-white/15 px-4 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#d4a373]"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full rounded-lg bg-white/[0.06] border border-white/15 px-4 py-3 text-white text-sm focus:outline-none focus:border-[#d4a373]"
                    >
                      {services.map((s) => (
                        <option key={s} value={s} className="text-[#111827]">{s}</option>
                      ))}
                    </select>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-lg bg-white/[0.06] border border-white/15 px-4 py-3 text-white/80 text-sm focus:outline-none focus:border-[#d4a373]"
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your event..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-lg bg-white/[0.06] border border-white/15 px-4 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#d4a373] resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25D366] py-3.5 text-sm font-600 text-white hover:bg-[#1fb855] transition"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Send via WhatsApp
                  </button>
                </form>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-2xl overflow-hidden h-full min-h-[420px] border border-gray-100 flex flex-col">
                <iframe
                  title="Classic Events Photography location"
                  src={studio.mapEmbed}
                  className="w-full flex-1 min-h-[320px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="bg-[#faf7f2] p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-serif text-xl text-[#111827] font-500">Visit Our Studio</p>
                    <p className="text-gray-500 text-sm mt-1">{studio.location}</p>
                  </div>
                  <WhatsAppButton variant="green" label="Chat on WhatsApp" className="!py-3 !px-5" />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
