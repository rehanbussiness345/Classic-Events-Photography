import { Container, Reveal, SectionHeading, GoldDivider } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { WhatsAppCTA } from "./Home";
import { studio, aboutImage, process, trustedHighlights } from "../data/studio";

export default function About() {
  return (
    <>
      <PageHero
        crumb="About"
        title="Our Story"
        subtitle="Three decades of capturing love, tradition and celebration in Hyderabad."
        image="https://images.pexels.com/photos/30184678/pexels-photo-30184678.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900"
      />

      {/* Intro */}
      <section className="section-py bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <Reveal>
              <img
                src={aboutImage}
                alt="Classic Events Photography team at work"
                className="rounded-2xl w-full object-cover aspect-[4/5]"
                loading="lazy"
              />
            </Reveal>
            <Reveal delay={120}>
              <p className="eyebrow text-[#d4a373]">Established 1992 · Mehdipatnam</p>
              <h2 className="font-serif text-4xl md:text-5xl font-600 text-[#111827] leading-tight mt-4">
                Capturing Hyderabad's Most Cherished Moments
              </h2>
              <p className="text-gray-500 leading-relaxed mt-5">
                {studio.name} began with a simple belief — that every wedding, every smile and every celebration
                deserves to be remembered beautifully. Over <strong className="text-[#1f2937]">33+ years</strong>, that belief has
                grown into one of Mehdipatnam's most trusted photography houses.
              </p>
              <p className="text-gray-500 leading-relaxed mt-4">
                Today, with <strong className="text-[#1f2937]">7000+ weddings</strong> and a million smiles behind us, we continue
                to blend timeless craftsmanship with modern cinematic technique — and we're proud that
                <strong className="text-[#1f2937]"> {studio.recommend}</strong> of our clients recommend us to their family and friends.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
                {trustedHighlights.map((h) => (
                  <div key={h.label}>
                    <p className="font-serif text-3xl text-[#d4a373] font-600">{h.value}</p>
                    <p className="text-gray-400 text-xs tracking-wide mt-1">{h.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mission / Vision */}
      <section className="section-py bg-[#faf7f2]">
        <Container>
          <div className="grid md:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full rounded-2xl bg-white p-10 border border-gray-100">
                <span className="text-3xl">🎯</span>
                <h3 className="font-serif text-3xl font-600 text-[#111827] mt-5">Our Mission</h3>
                <p className="text-gray-500 leading-relaxed mt-4">
                  To preserve life's most meaningful moments with honesty, artistry and emotion — delivering
                  photography and films that families treasure across generations, while making the entire
                  experience effortless and joyful.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-2xl bg-[#111827] p-10">
                <span className="text-3xl">🌟</span>
                <h3 className="font-serif text-3xl font-600 text-white mt-5">Our Vision</h3>
                <p className="text-white/70 leading-relaxed mt-4">
                  To remain Hyderabad's most loved and trusted photography studio — continuously raising the
                  bar in visual storytelling, embracing new technology like drone and cinematic videography,
                  and turning every celebration into a timeless work of art.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="section-py bg-white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How We Work"
              title="A Simple, Seamless Process"
              description="From first message to final album — booking your shoot is effortless."
            />
            <div className="mt-6 flex justify-center"><GoldDivider /></div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 70}>
                <div className="h-full rounded-2xl border border-gray-100 bg-[#faf7f2] p-8">
                  <span className="font-serif text-5xl text-[#d4a373]/40 font-600">{p.step}</span>
                  <h3 className="font-serif text-xl text-[#111827] font-500 mt-4">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mt-3">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="section-py bg-[#faf7f2]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Meet The Team"
              title="The People Behind The Lens"
              description="Experienced photographers dedicated to telling your story beautifully."
            />
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-6 mt-12 max-w-3xl mx-auto">
            {studio.team.map((m, i) => (
              <Reveal key={m.name} delay={i * 80}>
                <div className="rounded-2xl bg-white p-8 border border-gray-100 text-center">
                  <div className="h-20 w-20 mx-auto grid place-items-center rounded-full bg-[#111827] text-[#d4a373] font-serif text-2xl">
                    {m.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <h3 className="font-serif text-2xl text-[#111827] font-500 mt-5">{m.name}</h3>
                  <p className="text-[#d4a373] text-sm tracking-wide mt-1">{m.role}</p>
                  <a href={`tel:${m.phone.replace(/\s/g, "")}`} className="text-gray-500 text-sm mt-3 inline-block hover:text-[#111827]">
                    {m.phone}
                  </a>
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
