import { Link } from "react-router-dom";
import { Container } from "./ui";
import { WhatsAppIcon } from "./WhatsApp";
import { studio, whatsappLink, defaultBookingMessage } from "../data/studio";

export function Footer() {
  return (
    <footer className="bg-[#111827] text-white">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 pt-20 pb-14">
          <div>
            <span className="font-serif text-2xl font-600">Classic Events</span>
            <p className="text-[10px] tracking-[0.32em] uppercase text-[#d4a373] mt-1">
              Photography
            </p>
            <p className="text-white/60 text-sm leading-relaxed mt-5 max-w-xs">
              {studio.intro}
            </p>
          </div>

          <div>
            <h4 className="eyebrow text-[#d4a373] mb-5">Explore</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/" className="hover:text-[#d4a373]">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#d4a373]">About Us</Link></li>
              <li><Link to="/services" className="hover:text-[#d4a373]">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#d4a373]">Portfolio</Link></li>
              <li><Link to="/contact" className="hover:text-[#d4a373]">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-[#d4a373] mb-5">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>{studio.location}</li>
              <li>
                <a href={`mailto:${studio.email}`} className="hover:text-[#d4a373] break-all">
                  {studio.email}
                </a>
              </li>
              <li>
                <a href={whatsappLink(defaultBookingMessage)} className="hover:text-[#d4a373]">
                  {studio.whatsappDisplay}
                </a>
              </li>
              <li>{studio.hours}</li>
            </ul>
          </div>

          <div>
            <h4 className="eyebrow text-[#d4a373] mb-5">Follow & Book</h4>
            <div className="flex gap-3 mb-6">
              <a
                href={studio.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-10 w-10 grid place-items-center rounded-full border border-white/20 hover:border-[#d4a373] hover:text-[#d4a373] transition"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.3.07 1.69.07 4.91s0 3.6-.07 4.9c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.3.06-1.69.07-4.9.07s-3.6 0-4.91-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.18.25-1.81.41-2.24.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.52.01-4.76.07-.97.04-1.5.21-1.85.34-.46.18-.8.4-1.15.74-.34.35-.56.69-.74 1.15-.13.35-.3.88-.34 1.85C3.01 9.48 3 9.85 3 13s.01 3.52.07 4.76c.04.97.21 1.5.34 1.85.18.46.4.8.74 1.15.35.34.69.56 1.15.74.35.13.88.3 1.85.34 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c.97-.04 1.5-.21 1.85-.34.46-.18.8-.4 1.15-.74.34-.35.56-.69.74-1.15.13-.35.3-.88.34-1.85.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.04-.97-.21-1.5-.34-1.85a3.1 3.1 0 0 0-.74-1.15 3.1 3.1 0 0 0-1.15-.74c-.35-.13-.88-.3-1.85-.34C15.52 4.01 15.15 4 12 4zm0 3.06A4.94 4.94 0 1 0 12 17a4.94 4.94 0 0 0 0-9.88zm0 8.14A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zm6.3-8.34a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z"/></svg>
              </a>
              <a
                href={studio.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-10 w-10 grid place-items-center rounded-full border border-white/20 hover:border-[#d4a373] hover:text-[#d4a373] transition"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>
              </a>
              <a
                href={whatsappLink(defaultBookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="h-10 w-10 grid place-items-center rounded-full border border-white/20 hover:border-[#d4a373] hover:text-[#d4a373] transition"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-white/60">{studio.instagramHandle}</p>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {studio.name}. All rights reserved.</p>
          <p>Mehdipatnam, Hyderabad · Capturing Moments Since 1992</p>
        </div>
      </Container>
    </footer>
  );
}
