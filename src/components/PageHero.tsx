import { Link } from "react-router-dom";
import { Container } from "./ui";

export function PageHero({
  title,
  subtitle,
  image,
  crumb,
}: {
  title: string;
  subtitle: string;
  image: string;
  crumb: string;
}) {
  return (
    <section className="relative h-[52vh] min-h-[380px] flex items-end overflow-hidden -mt-[72px] pt-[72px]">
      <div className="absolute inset-0">
        <img src={image} alt={title} className="h-full w-full object-cover animate-kenburns" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/55 to-[#111827]/35" />
      </div>
      <Container className="relative z-10 pb-14">
        <p className="eyebrow text-[#d4a373]">
          <Link to="/" className="hover:text-white">Home</Link> / {crumb}
        </p>
        <h1 className="font-serif text-white text-5xl md:text-6xl font-600 leading-tight mt-4">
          {title}
        </h1>
        <p className="text-white/75 text-lg max-w-xl mt-4">{subtitle}</p>
      </Container>
    </section>
  );
}
