import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Container } from "./ui";
import { WhatsAppButton } from "./WhatsApp";
import { studio } from "../data/studio";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

export function AnnouncementBar() {
  return (
    <div className="bg-[#111827] text-white text-center text-[12.5px] tracking-wide py-2.5 px-4">
      <span className="text-[#d4a373]">★</span>{" "}
      Over 33 Years · 7000+ Weddings · A Million Smiles —{" "}
      <span className="hidden sm:inline">Now Booking 2026 Dates · </span>
      <a href={`https://wa.me/${studio.whatsapp}`} className="underline underline-offset-2 hover:text-[#d4a373]">
        Enquire on WhatsApp
      </a>
    </div>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const solid = scrolled || !isHome || open;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        solid ? "bg-white/95 backdrop-blur shadow-sm" : "bg-transparent"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-[72px]">
          <Link to="/" className="flex flex-col leading-none">
            <span
              className={`font-serif text-2xl font-600 tracking-tight ${
                solid ? "text-[#111827]" : "text-white"
              }`}
            >
              Classic Events
            </span>
            <span
              className={`text-[10px] tracking-[0.32em] uppercase mt-0.5 ${
                solid ? "text-[#d4a373]" : "text-white/70"
              }`}
            >
              Photography
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-sm tracking-wide transition-colors ${
                    solid ? "text-[#1f2937]" : "text-white/90"
                  } hover:text-[#d4a373] ${isActive ? "text-[#d4a373]" : ""}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <WhatsAppButton variant="green" label="Book Your Shoot" className="!py-2.5 !px-5" />
          </div>

          <button
            className="lg:hidden p-2"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <div className={`w-6 space-y-1.5 ${solid ? "text-[#111827]" : "text-white"}`}>
              <span className={`block h-0.5 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden bg-white transition-[max-height] duration-300 ${
          open ? "max-h-96 border-t border-gray-100" : "max-h-0"
        }`}
      >
        <Container>
          <nav className="flex flex-col py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `py-3 text-[15px] border-b border-gray-100 ${
                    isActive ? "text-[#d4a373]" : "text-[#1f2937]"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="pt-4 pb-2">
              <WhatsAppButton variant="green" className="w-full" />
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
