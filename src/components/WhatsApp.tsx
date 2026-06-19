import { whatsappLink, defaultBookingMessage, studio } from "../data/studio";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M16.004 3C9.383 3 4 8.383 4 15.004c0 2.114.553 4.177 1.602 5.998L4 29l8.18-1.564a11.94 11.94 0 0 0 3.823.627h.001C22.621 28.063 28 22.68 28 16.06 28 9.439 22.621 3 16.004 3zm0 21.86h-.002a9.86 9.86 0 0 1-3.46-.643l-.248-.097-4.854.928.94-4.73-.16-.243a9.78 9.78 0 0 1-1.51-5.275c0-5.42 4.41-9.83 9.835-9.83 2.628 0 5.097 1.024 6.954 2.882a9.76 9.76 0 0 1 2.88 6.954c0 5.42-4.41 9.83-9.835 9.83zm5.395-7.36c-.295-.148-1.748-.863-2.019-.962-.27-.099-.467-.148-.664.148-.197.295-.762.961-.934 1.158-.172.198-.344.222-.639.074-.295-.148-1.247-.46-2.376-1.466-.878-.783-1.471-1.75-1.643-2.046-.172-.295-.018-.455.13-.602.134-.133.295-.345.443-.518.148-.172.197-.296.296-.493.099-.198.05-.37-.025-.518-.074-.148-.664-1.6-.91-2.192-.24-.576-.483-.498-.664-.507l-.566-.01c-.197 0-.518.074-.789.37-.27.295-1.034 1.01-1.034 2.462s1.059 2.855 1.207 3.052c.148.198 2.083 3.182 5.046 4.462.705.305 1.255.487 1.684.623.708.225 1.352.193 1.861.117.568-.085 1.748-.715 1.994-1.405.246-.69.246-1.282.172-1.405-.074-.124-.27-.198-.566-.346z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(defaultBookingMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="hidden md:flex fixed bottom-7 right-7 z-50 h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-600/30 transition-transform hover:scale-110"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}

export function StickyMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 flex gap-3 border-t border-gray-200 bg-white/95 backdrop-blur px-4 py-3">
      <a
        href={`tel:${studio.team[0].phone.replace(/\s/g, "")}`}
        className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#111827] py-3 text-sm font-500 text-[#111827]"
      >
        Call Now
      </a>
      <a
        href={whatsappLink(defaultBookingMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-600 text-white"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Book Your Shoot
      </a>
    </div>
  );
}

export function WhatsAppButton({
  message,
  label = "Book Your Shoot",
  variant = "solid",
  className = "",
}: {
  message?: string;
  label?: string;
  variant?: "solid" | "outline" | "green";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-500 tracking-wide transition-all duration-300";
  const styles =
    variant === "solid"
      ? "bg-[#d4a373] text-[#111827] hover:bg-[#c08d5c]"
      : variant === "green"
      ? "bg-[#25D366] text-white hover:bg-[#1fb855]"
      : "border border-white/40 text-white hover:bg-white hover:text-[#111827]";
  return (
    <a
      href={whatsappLink(message ?? defaultBookingMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

export { WhatsAppIcon };
