const guides = [
  { title: "Flipkart label printing, start to finish", href: "/guides/flipkart-label-printing" },
  { title: "Thermal printer settings that prevent scaling", href: "/guides/thermal-printer-settings" },
  { title: "A practical guide to label sizes", href: "/guides/label-sizes" },
  { title: "Packing and dispatch checklist", href: "/guides/packing-and-dispatch" },
  { title: "Label quality checklist", href: "/guides/label-quality-checklist" },
];

const printingProblems = [
  {
    title: "“Fit to page” makes the label too small",
    body: "Choose Actual size or 100% in the print dialog and select the 4×6 in paper size. Fit-to-page scaling can change the barcode dimensions.",
  },
  {
    title: "A barcode looks blurred or will not scan",
    body: "Print from the PDF rather than a screenshot, check the printer's darkness setting, and test one label before printing a whole batch.",
  },
  {
    title: "An address or part of the label is clipped",
    body: "Review the page preview and crop calibration before converting. If the source PDF itself is truncated, re-download it from Seller Hub.",
  },
  {
    title: "Pages have unexpected margins or orientation",
    body: "Confirm that the printer driver is using 4×6 in portrait paper and that no custom scaling or rotation is enabled.",
  },
];

export default function ToolContent() {
  return (
    <section
      aria-labelledby="labeltrim-guide-title"
      className="mt-16 border-t border-white/5 pt-10 text-left"
    >
      <div className="max-w-3xl">
        <p className="text-[11px] font-bold uppercase tracking-widest text-fk-soft">Seller workspace</p>
        <h2 id="labeltrim-guide-title" className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          From a combined Seller Hub PDF to print-ready labels
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          LabelTrim is a free, browser-based helper for Flipkart sellers who need to prepare shipping
          labels for a thermal printer. It is designed for a straightforward workflow: upload, review,
          convert, and print.
        </p>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">What LabelTrim does</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            LabelTrim reads the combined A4 label-and-invoice PDF you choose, finds the shipping-label
            area on each page, and rebuilds the labels as 4×6 inch pages in one new PDF. The invoice
            content is left out of those new pages, and your original file is not overwritten.
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-400">
            <li className="flex gap-2"><span className="text-fk-soft">•</span>Preview the crop before creating the output.</li>
            <li className="flex gap-2"><span className="text-fk-soft">•</span>Check page-by-page crop status and warnings.</li>
            <li className="flex gap-2"><span className="text-fk-soft">•</span>Keep the processing on your own device.</li>
          </ul>
        </article>

        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <h3 className="text-lg font-bold text-white">How to use it</h3>
          <ol className="mt-3 space-y-3 text-sm leading-relaxed text-slate-400">
            <li><span className="font-semibold text-slate-200">1. Download.</span> Get the combined label PDF from Flipkart Seller Hub&apos;s bulk “Print Label” option.</li>
            <li><span className="font-semibold text-slate-200">2. Upload.</span> Drop the PDF into LabelTrim, or try the built-in demo batch.</li>
            <li><span className="font-semibold text-slate-200">3. Review.</span> Check the preview and per-page status; adjust crop calibration only if your sample needs it.</li>
            <li><span className="font-semibold text-slate-200">4. Convert.</span> Create and download the merged 4×6 PDF.</li>
            <li><span className="font-semibold text-slate-200">5. Print and check.</span> Use 4×6 in paper at 100% / Actual size and scan one test label.</li>
          </ol>
          <a href="/how-to-use" className="mt-4 inline-block text-xs font-semibold text-fk-soft underline underline-offset-4 hover:text-white">
            Read the complete how-to guide →
          </a>
        </article>
      </div>

      <article className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Why Flipkart sellers use LabelTrim</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Less manual cropping", "Prepare a batch without cutting labels out one screenshot at a time."],
            ["Consistent page size", "Each output page is built at 4×6 inches for a predictable print layout."],
            ["Local file handling", "Your chosen PDF is processed in the browser rather than sent to a LabelTrim server."],
            ["One merged download", "Keep the converted labels together in a single PDF for your packing desk."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-xl bg-white/[0.03] p-4">
              <h4 className="text-sm font-semibold text-slate-200">{title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{body}</p>
            </div>
          ))}
        </div>
      </article>

      <article className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Common printing problems and fixes</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {printingProblems.map((problem) => (
            <div key={problem.title} className="rounded-xl border border-white/5 bg-slate-950/30 p-4">
              <h4 className="text-sm font-semibold text-slate-200">{problem.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{problem.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          Always check the current Seller Hub instructions and your printer manufacturer&apos;s settings;
          LabelTrim cannot change Flipkart&apos;s source template or your printer driver.
        </p>
      </article>

      <div className="mt-5 rounded-2xl border border-fk/20 bg-fk/[0.06] p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white">Keep learning</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          These practical guides cover the printing workflow, printer setup, paper sizes, packing, and
          final quality checks.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.href}>
              <a href={guide.href} className="text-xs font-medium text-fk-soft underline decoration-fk/40 underline-offset-4 hover:text-white">
                {guide.title} →
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
