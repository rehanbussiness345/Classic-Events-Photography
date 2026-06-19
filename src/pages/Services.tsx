import { Container, Reveal, SectionHeading, GoldDivider } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { WhatsAppButton } from "../components/WhatsApp";
import { WhatsAppCTA } from "./Home";
import { services, process } from "../data/studio";

export default function Services() {
  return (
    <>
      <PageHero
        crumb="Services"
        title="Our Services"
        subtitle="Full-service photography & videography for every celebration — crafted to perfection."
        image="https://images.pexels.com/photos/36836730/pexels-photo-36836730.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900"
      />

      <section className="section-py bg-white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What We Offer"
              title="Comprehensive Photography Services"
              description="From weddings to commercial shoots, every service is delivered with the same premium standard and attention to detail."
            />
            <div className="mt-6 flex justify-center"><GoldDivider /></div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 items-stretch">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 70}>
                <div className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-[#faf7f2] p-8 hover:bg-white hover:shadow-xl hover:shadow-gray-100 hover:border-[#d4a373]/40 transition-all duration-300">
                  <div className="h-14 w-14 grid place-items-center rounded-xl bg-white text-2xl shadow-sm">
                    {s.icon}
                  </div>
                  <h3 className="font-serif text-xl text-[#111827] font-500 mt-5">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mt-3">{s.desc}</p>

                  <div className="mt-5 pt-5 border-t border-gray-200/70">
                    <p className="eyebrow text-[#d4a373] mb-3">Deliverables</p>
                    <ul className="space-y-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2.5 text-sm text-[#1f2937]">
                          <span className="text-[#d4a373]">✦</span> {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-1">
                    <WhatsAppButton
                      variant="solid"
                      label="Enquire Now"
                      message={`Hi Classic Events Photography! I'm interested in your ${s.title} service. Please share details.`}
                      className="w-full !bg-[#111827] !text-white hover:!bg-[#1f2937]"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="section-py bg-[#111827]">
        <Container>
          <Reveal>
            <SectionHeading
              light
              eyebrow="Our Process"
              title="How Your Project Comes To Life"
              description="A clear, four-step journey from your first message to the final delivery."
            />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 70}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8">
                  <span className="font-serif text-5xl text-[#d4a373] font-600">{p.step}</span>
                  <h3 className="font-serif text-xl text-white font-500 mt-4">{p.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed mt-3">{p.desc}</p>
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
