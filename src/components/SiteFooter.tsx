const footerColumns = [
  {
    title: "Tool",
    links: [
      { label: "Label cropper", href: "/" },
      { label: "How to use", href: "/how-to-use" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Flipkart label printing", href: "/guides/flipkart-label-printing" },
      { label: "Thermal printer settings", href: "/guides/thermal-printer-settings" },
      { label: "Label sizes", href: "/guides/label-sizes" },
      { label: "Packing and dispatch", href: "/guides/packing-and-dispatch" },
      { label: "Label quality checklist", href: "/guides/label-quality-checklist" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/60">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <a href="/" className="inline-flex items-center gap-2 text-sm font-extrabold text-white">
              Label<span className="text-fk-soft">Trim</span>
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-500">
              A browser-based workspace for turning Flipkart shipping-label PDFs into clean 4×6
              label pages.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {column.title}
                </h2>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-xs leading-relaxed text-slate-500 transition-colors hover:text-fk-soft"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-white/5 pt-5">
          <p className="text-[11px] leading-relaxed text-slate-500">
            <span className="font-semibold text-slate-300">LabelTrim is not affiliated with Flipkart.</span>{" "}
            Flipkart is a trademark of Flipkart Internet Pvt. Ltd. LabelTrim is an independent tool.
          </p>
          <p className="mt-2 text-[10px] leading-relaxed text-slate-600">
            PDFs are processed in your browser. See the <a href="/privacy-policy" className="underline underline-offset-2 hover:text-slate-400">Privacy Policy</a> for advertising, analytics, and file-handling details.
          </p>
        </div>
      </div>
    </footer>
  );
}
