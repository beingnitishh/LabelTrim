const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How to use", href: "/how-to-use" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const guideLinks = [
  { label: "Flipkart label printing", href: "/guides/flipkart-label-printing" },
  { label: "Thermal printer settings", href: "/guides/thermal-printer-settings" },
  { label: "Label sizes", href: "/guides/label-sizes" },
  { label: "Packing and dispatch", href: "/guides/packing-and-dispatch" },
  { label: "Label quality checklist", href: "/guides/label-quality-checklist" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];

const linkClass =
  "text-xs font-medium text-slate-400 transition-colors hover:text-white focus:outline-none focus:text-white";

function Menu({
  label,
  links,
  wide = false,
}: {
  label: string;
  links: { label: string; href: string }[];
  wide?: boolean;
}) {
  return (
    <details className="group relative">
      <summary
        className={`flex cursor-pointer list-none items-center gap-1 ${linkClass} [&::-webkit-details-marker]:hidden`}
      >
        {label}
        <span className="text-[9px] text-slate-600 transition-transform group-open:rotate-180">▾</span>
      </summary>
      <div
        className={`mt-2 rounded-xl border border-white/10 bg-slate-900 p-2 shadow-2xl shadow-black/40 sm:absolute sm:left-0 sm:top-full sm:z-30 ${
          wide ? "w-72" : "w-56"
        }`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="block rounded-lg px-3 py-2 text-xs text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            {link.label}
          </a>
        ))}
      </div>
    </details>
  );
}

export default function SiteNav() {
  return (
    <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {primaryLinks.map((link) => (
        <a key={link.href} href={link.href} className={linkClass}>
          {link.label}
        </a>
      ))}
      <Menu label="Guides" links={guideLinks} wide />
      <Menu label="Legal" links={legalLinks} />
    </nav>
  );
}
