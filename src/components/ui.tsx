import { useEffect, useRef, useState, type ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`container-px ${className}`}>{children}</div>;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div
      className={`${align === "center" ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl"}`}
    >
      {eyebrow && (
        <p
          className={`eyebrow ${light ? "text-[#d4a373]" : "text-[#d4a373]"}`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif mt-4 text-4xl md:text-5xl font-600 leading-[1.08] ${
          light ? "text-white" : "text-[#111827]"
        }`}
        style={{ marginTop: "16px" }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base md:text-lg leading-relaxed ${
            light ? "text-white/70" : "text-gray-500"
          }`}
          style={{ marginTop: "20px" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function GoldDivider({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-3" aria-hidden>
      <span className={`h-px w-8 ${light ? "bg-white/40" : "bg-[#d4a373]/50"}`} />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#d4a373]" />
      <span className={`h-px w-8 ${light ? "bg-white/40" : "bg-[#d4a373]/50"}`} />
    </div>
  );
}
