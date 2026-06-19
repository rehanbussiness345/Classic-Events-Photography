import { Container, Reveal, SectionHeading, GoldDivider } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { Gallery } from "../components/Gallery";
import { WhatsAppCTA } from "./Home";

export default function Portfolio() {
  return (
    <>
      <PageHero
        crumb="Portfolio"
        title="Our Portfolio"
        subtitle="A gallery of timeless frames — weddings, pre-weddings, events and more."
        image="https://images.pexels.com/photos/17312688/pexels-photo-17312688.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900"
      />

      <section className="section-py bg-white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="The Gallery"
              title="Moments We've Captured"
              description="Filter by category and tap any image to view it full-screen. Every frame is a real moment, beautifully preserved."
            />
            <div className="mt-6 flex justify-center"><GoldDivider /></div>
          </Reveal>
          <div className="mt-12">
            <Gallery />
          </div>
        </Container>
      </section>

      <WhatsAppCTA />
    </>
  );
}
