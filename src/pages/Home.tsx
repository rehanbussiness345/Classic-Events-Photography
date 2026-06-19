import { Link } from "react-router-dom";
import { Container, Reveal, SectionHeading, GoldDivider } from "../components/ui";
import { WhatsAppButton } from "../components/WhatsApp";
import { Gallery } from "../components/Gallery";
import {
  studio,
  heroImage,
  aboutImage,
  services,
  testimonials,
  trustedHighlights,
} from "../data/studio";

const whyChoose = [
  { icon: "🏆", title: "33+ Years of Legacy", desc: "Three decades of trusted experience photographing Hyderabad's most memorable celebrations." },
  { icon: "💎", title: "7000+ Weddings Captured", desc: "A proven track record that few studios in the city can match — every frame crafted with care." },
  { icon: "🎥", title: "Cinematic Storytelling", desc: "Candid, traditional, drone and cinematic coverage that turns moments into timeless films." },
  { icon: "⚡", title: "Reliable & On Time", desc: "Professional team, modern equipment and on-schedule delivery, every single time." },
  { icon: "💬", title: "Easy WhatsApp Booking", desc: "Plan, customise and confirm your shoot in minutes — directly over WhatsApp." },
  { icon: "❤️", title: "96% Recommend Us", desc: "Loved by families across Hyderabad with consistent 5-star feedback and referrals." },
];

const categories = [
  { name: "Weddings", img: "https://images.pexels.com/photos/38147801/pexels-photo-38147801.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600" },
  { name: "Pre-Weddings", img: "https://images.pexels.com/photos/37912240/pexels-photo-37912240.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600" },
  { name: "Engagements", img: "https://images.pexels.com/photos/29243958/pexels-photo-29243958.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600" },
  { name: "Events", img: "https://images.pexels.com/photos/14395559/pexels-photo-14395559.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600" },
  { name: "Maternity", img: "https://images.pexels.com/photos/33941958/pexels-photo-33941958.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600" },
  { name: "Fashion", img: "https://images.pexels.com/photos/34921744/pexels-photo-34921744.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600" },
  { name: "Products", img: "https://images.pexels.com/photos/15737947/pexels-photo-15737947.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600" },
  { name: "Portraits", img: "https://images.pexels.com/photos/12140332/pexels-photo-12140332.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=600" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden -mt-[72px] pt-[72px]">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Classic Events Photography — Indian wedding"
            className="h-full w-full object-cover animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/90 via-[#111827]/60 to-[#111827]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-transparent to-transparent" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-2xl py-20 fade-up">
            <p className="eyebrow text-[#d4a373]">Mehdipatnam · Hyderabad · Since 1992</p>
            <h1 className="font-serif text-white text-5xl md:text-7xl font-600 leading-[1.04] mt-6">
              Timeless Stories,
              <br />
              <span className="text-[#d4a373]">Captured Forever.</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mt-6 max-w-xl">
              {studio.tagline}. We craft luxury wedding & event photography that you'll
              treasure for generations.
            </p>
            <div className="flex flex-wrap gap-4 mt-9">
              <WhatsAppButton variant="green" label="Book Your Shoot" />
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/40 px-7 py-3.5 text-sm font-500 tracking-wide text-white transition-all hover:bg-white hover:text-[#111827]"
              >
                View Portfolio
              </Link>
            </div>

            {/* Trusted strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-14 max-w-xl">
              {trustedHighlights.map((h) => (
                <div key={h.label}>
                  <p className="font-serif text-3xl md:text-4xl text-[#d4a373] font-600">{h.value}</p>
                  <p className="text-white/60 text-xs tracking-wide mt-1">{h.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ABOUT */}
      <section className="section-py bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <Reveal>
              <div className="relative">
                <img
                  src={aboutImage}
                  alt="Behind the scenes — Classic Events Photography"
                  className="rounded-2xl w-full object-cover aspect-[4/5]"
                  loading="lazy"
                />
                <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-[#111827] text-white rounded-2xl px-7 py-6 shadow-xl">
                  <p className="font-serif text-4xl text-[#d4a373] font-600">33+</p>
                  <p className="text-xs tracking-wide text-white/70 mt-1">Years of Excellence</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <p className="eyebrow text-[#d4a373]">About The Studio</p>
              <h2 className="font-serif text-4xl md:text-5xl font-600 text-[#111827] leading-tight mt-4">
                A Legacy of Capturing Love & Celebration
              </h2>
              <p className="text-gray-500 leading-relaxed mt-5">
                Based in the heart of Mehdipatnam, Hyderabad, <strong className="text-[#1f2937]">Classic Events Photography</strong> has
                been documenting life's most precious moments for over three decades. From grand weddings to intimate
                family milestones, our work blends timeless tradition with modern, cinematic artistry.
              </p>
              <p className="text-gray-500 leading-relaxed mt-4">
                With <strong className="text-[#1f2937]">7000+ weddings</strong> and a million smiles behind the lens, our experienced
                team is trusted by families across the city to tell their stories with elegance, emotion and care.
              </p>

              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mt-8">
                {["Candid & Traditional", "Cinematic Films", "Drone Coverage", "Designed Albums"].map((f) => (
                  <div key={f} className="flex items-center gap-3 text-sm text-[#1f2937]">
                    <span className="text-[#d4a373]">✦</span> {f}
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-500 text-[#111827] border-b-2 border-[#d4a373] pb-1 hover:gap-3 transition-all"
                >
                  Discover Our Story →
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* CATEGORIES */}
      <section className="section-py bg-[#faf7f2]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What We Capture"
              title="Photography Categories"
              description="From the grandeur of weddings to the subtlety of a newborn's first days — we specialise across every genre."
            />
            <div className="mt-6 flex justify-center"><GoldDivider /></div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {categories.map((c, i) => (
              <Reveal key={c.name} delay={i * 60}>
                <Link to="/portfolio" className="group relative block overflow-hidden rounded-xl aspect-[3/4]">
                  <img
                    src={c.img}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-serif text-white text-xl font-500">{c.name}</h3>
                    <span className="text-[#d4a373] text-[11px] tracking-[0.25em] uppercase opacity-0 group-hover:opacity-100 transition">
                      View Gallery →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="section-py bg-white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Featured Work"
              title="Our Signature Portfolio"
              description="A curated selection of frames from recent weddings, pre-weddings and celebrations across Hyderabad."
            />
            <div className="mt-6 flex justify-center"><GoldDivider /></div>
          </Reveal>
          <div className="mt-12">
            <Gallery limit={9} />
          </div>
          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#111827] px-8 py-3.5 text-sm font-500 tracking-wide text-white hover:bg-[#1f2937] transition"
            >
              Explore Full Portfolio
            </Link>
          </div>
        </Container>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section-py bg-[#111827]">
        <Container>
          <Reveal>
            <SectionHeading
              light
              eyebrow="Our Services"
              title="Crafted For Every Occasion"
              description="Comprehensive photography & videography services tailored to your celebration."
            />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 hover:border-[#d4a373]/50 hover:bg-white/[0.06] transition-all duration-300">
                  <span className="text-3xl">{s.icon}</span>
                  <h3 className="font-serif text-xl text-white font-500 mt-5">{s.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mt-3">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#d4a373] px-8 py-3.5 text-sm font-500 tracking-wide text-[#111827] hover:bg-[#c08d5c] transition"
            >
              See All Services
            </Link>
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-py bg-white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="The Classic Events Difference"
              description="Why thousands of families across Hyderabad have trusted us with their most important days."
            />
            <div className="mt-6 flex justify-center"><GoldDivider /></div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {whyChoose.map((w, i) => (
              <Reveal key={w.title} delay={i * 60}>
                <div className="h-full rounded-2xl border border-gray-100 bg-[#faf7f2] p-8 hover:shadow-xl hover:shadow-gray-100 transition-all duration-300">
                  <div className="h-14 w-14 grid place-items-center rounded-xl bg-white text-2xl shadow-sm">
                    {w.icon}
                  </div>
                  <h3 className="font-serif text-xl text-[#111827] font-500 mt-5">{w.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mt-3">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-py bg-[#faf7f2]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Client Love"
              title="Trusted & Recommended"
              description={`${studio.recommend} of clients recommend us across ${studio.reviewCount}+ verified reviews on Facebook.`}
            />
            <div className="mt-6 flex justify-center"><GoldDivider /></div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="h-full rounded-2xl bg-white p-8 shadow-sm border border-gray-100 flex flex-col">
                  <div className="flex text-[#f59e0b] text-lg">
                    {"★★★★★".split("").map((s, j) => <span key={j}>{s}</span>)}
                  </div>
                  <p className="text-[#1f2937] leading-relaxed mt-5 flex-1 italic">"{t.text}"</p>
                  <div className="mt-6 pt-5 border-t border-gray-100">
                    <p className="font-500 text-[#111827]">{t.name}</p>
                    <p className="text-sm text-gray-400">{t.location}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <WhatsAppCTA />
    </>
  );
}

export function WhatsAppCTA() {
  return (
    <section className="relative section-py overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/35069916/pexels-photo-35069916.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900"
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#111827]/85" />
      </div>
      <Container className="relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="eyebrow text-[#d4a373]">Let's Create Together</p>
          <h2 className="font-serif text-4xl md:text-5xl font-600 text-white leading-tight mt-4">
            Ready to Book Your Shoot?
          </h2>
          <p className="text-white/75 leading-relaxed mt-5">
            Tell us about your celebration and we'll share availability, packages and ideas — instantly over WhatsApp.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <WhatsAppButton variant="green" label="Chat on WhatsApp" />
            <a
              href={`tel:${studio.team[0].phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/40 px-7 py-3.5 text-sm font-500 tracking-wide text-white hover:bg-white hover:text-[#111827] transition"
            >
              Call {studio.team[0].phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
