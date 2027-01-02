export const guideLinks = [
  { label: "Flipkart label printing", href: "/guides/flipkart-label-printing" },
  { label: "Thermal printer settings", href: "/guides/thermal-printer-settings" },
  { label: "Label sizes", href: "/guides/label-sizes" },
  { label: "Packing and dispatch", href: "/guides/packing-and-dispatch" },
  { label: "Label quality checklist", href: "/guides/label-quality-checklist" },
];

const guideCta = `
  <div class="content-card content-cta">
    <h2>Ready to prepare a batch?</h2>
    <p>Open the <a href="/">LabelTrim label cropper</a> to review and convert a combined label PDF in your browser.</p>
    <p><a href="/how-to-use">Read the step-by-step how-to guide</a> or <a href="/contact">contact us with a question</a>.</p>
  </div>
`;

export const pages = [
  {
    path: "/about",
    title: "About LabelTrim",
    description:
      "Learn about LabelTrim, an independent browser-based tool for preparing Flipkart shipping-label PDFs for 4×6 thermal printing.",
    eyebrow: "About the tool",
    heading: "A simpler label-preparation workflow for sellers",
    intro:
      "LabelTrim helps Flipkart sellers turn a combined shipping-label PDF into clean 4×6 inch pages without manual screenshot cropping.",
    body: `
      <section class="content-section">
        <h2>What LabelTrim is for</h2>
        <p>Flipkart Seller Hub can provide a combined PDF containing shipping labels and invoice information. That format is useful for a batch, but it is not always the format a small thermal printer expects. LabelTrim gives you a way to review the label area and create a new PDF with one 4×6 inch page for each source label page.</p>
        <p>The tool is aimed at practical seller workflows: downloading a batch, checking the crop, converting the file, and printing at the packing desk. It does not replace Seller Hub, a courier, or your own order-management process.</p>
      </section>
      <section class="content-section">
        <h2>How the tool works</h2>
        <p>You choose a PDF on your device. LabelTrim reads its pages and text layer in your browser, calculates a crop plan, and lets you inspect the result before creating the output. The converted PDF is built in the browser and downloaded to your device.</p>
        <ul class="content-list">
          <li>Review a visual preview and per-page crop status.</li>
          <li>Use calibrated crop settings when a source sample needs adjustment.</li>
          <li>Download one merged 4×6 PDF for your printing workflow.</li>
        </ul>
      </section>
      <section class="content-section">
        <h2>Privacy and independence</h2>
        <p>LabelTrim is an independent tool and is not affiliated with Flipkart. Flipkart is a trademark of Flipkart Internet Pvt. Ltd. The application does not require an account, and its PDF-processing code does not send your uploaded PDF to a LabelTrim server.</p>
        <p>The site uses Google AdSense and Google Tag Manager scripts. Those providers may use cookies or collect technical information as described in our <a href="/privacy-policy">Privacy Policy</a>.</p>
      </section>
      <div class="content-card content-cta">
        <h2>Start with a batch</h2>
        <p><a href="/">Open LabelTrim</a>, or read the <a href="/how-to-use">how-to guide</a> before you begin.</p>
      </div>
    `,
  },
  {
    path: "/contact",
    title: "Contact LabelTrim",
    description:
      "Contact LabelTrim about the Flipkart label cropper, printing guides, privacy, or technical questions.",
    eyebrow: "Contact",
    heading: "Get in touch with LabelTrim",
    intro:
      "Questions about the tool, a guide, or a printing problem? Email us and include enough detail to help us understand the issue.",
    body: `
      <section class="content-section">
        <h2>Email</h2>
        <p class="contact-email"><a href="mailto:being.nitishh@gmail.com">being.nitishh@gmail.com</a></p>
        <p>Use this address for questions about LabelTrim. Please do not include customer names, full addresses, GSTIN details, or complete shipping-label PDFs in your message.</p>
      </section>
      <section class="content-section">
        <h2>Helpful details to include</h2>
        <ul class="content-list">
          <li>What you were trying to do and which page you opened.</li>
          <li>Your printer make and model, if the question is about printing.</li>
          <li>The paper size and print setting you selected.</li>
          <li>A description of the problem without sharing customer information.</li>
        </ul>
      </section>
      <section class="content-section">
        <h2>Before you write</h2>
        <p>For a quick workflow answer, start with the <a href="/how-to-use">how-to guide</a>, the <a href="/faq">frequently asked questions</a>, or our <a href="/guides/label-quality-checklist">label quality checklist</a>. For privacy questions, see the <a href="/privacy-policy">Privacy Policy</a>.</p>
      </section>
    `,
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "LabelTrim Privacy Policy: local PDF handling, Google AdSense cookies, third-party advertising cookies, personalised-ad opt-out, and Google Tag Manager.",
    eyebrow: "Legal",
    heading: "Privacy Policy",
    intro:
      "This policy explains how LabelTrim handles the PDFs you choose to process and how advertising and tag-management services may use cookies.",
    body: `
      <p class="updated">Last updated: January 2, 2027</p>
      <section class="content-section">
        <h2>1. Scope</h2>
        <p>This Privacy Policy applies to the LabelTrim website at labeltrim.vercel.app and its label-cropping tool. LabelTrim is an independent service and is not affiliated with Flipkart.</p>
      </section>
      <section class="content-section">
        <h2>2. How uploaded PDFs are handled</h2>
        <p>When you choose an “uploaded” PDF, the file is read from your device by your browser. LabelTrim parses the PDF, calculates crop positions, previews the result, and creates a new PDF in memory so you can download it. The PDF-processing code does not upload the file to a LabelTrim server, create an account for you, or store it in a LabelTrim database.</p>
        <p>The source file and converted output are held in browser memory during processing. Closing or reloading the tab clears that in-memory state. A PDF you download remains on your device according to your browser&apos;s download and storage settings. LabelTrim does not receive the contents of your PDF through the cropping workflow.</p>
        <p>Please avoid emailing complete label PDFs or customer information to us. If you contact <a href="mailto:being.nitishh@gmail.com">being.nitishh@gmail.com</a>, include only the details needed to answer your question.</p>
      </section>
      <section class="content-section">
        <h2>3. Google AdSense cookies</h2>
        <p>LabelTrim loads Google AdSense. Google AdSense may use cookies, and Google&apos;s advertising partners may use cookies, similar technologies, or device identifiers to serve ads, measure ad interactions, prevent fraud, and understand how visitors use the site. Third-party ad cookies may be set when an advertisement or ad-related request is loaded.</p>
        <p>Where personalised advertising is enabled, Google may use information about previous visits to this or other websites to make ads more relevant. You can review and change this choice in <a href="https://adssettings.google.com/" rel="noopener noreferrer">Google Ads Settings</a>. You can also control or delete cookies through your browser settings. Opting out of personalised ads may reduce ad relevance, but it does not necessarily stop all advertising or all cookies.</p>
        <p>For more information about advertising technologies, see <a href="https://policies.google.com/technologies/ads" rel="noopener noreferrer">Google&apos;s advertising technologies information</a> and <a href="https://policies.google.com/privacy" rel="noopener noreferrer">Google&apos;s Privacy Policy</a>.</p>
      </section>
      <section class="content-section">
        <h2>4. Third-party ad cookies</h2>
        <p>Advertisements can come from third-party networks and can involve requests to domains other than LabelTrim. Those providers may set their own cookies or use other tracking technologies. LabelTrim does not control those providers&apos; cookies. Review their privacy policies and use your browser or an advertising-choice tool if you want more control.</p>
      </section>
      <section class="content-section">
        <h2>5. Google Tag Manager</h2>
        <p>The site loads Google Tag Manager with container ID GTM-5T2T3T4B. Google Tag Manager can load additional tags and scripts. Depending on the tags configured, it or its destinations may set cookies or transmit technical information such as device, browser, or usage data to Google and other services.</p>
        <p>The LabelTrim PDF-processing code does not send uploaded PDFs to Google Tag Manager. Tag Manager and its destinations are separate from the local cropping workflow and are governed by their own terms and privacy policies.</p>
      </section>
      <section class="content-section">
        <h2>6. Your choices</h2>
        <ul class="content-list">
          <li>Use your browser settings to block or delete cookies; blocking cookies may affect some site features.</li>
          <li>Visit <a href="https://adssettings.google.com/" rel="noopener noreferrer">Google Ads Settings</a> to manage personalised advertising.</li>
          <li>Do not upload or email sensitive customer information through the contact page.</li>
        </ul>
      </section>
      <section class="content-section">
        <h2>7. Changes and contact</h2>
        <p>We may update this policy as the site or its providers change. The date above shows the latest revision. Questions can be sent to <a href="mailto:being.nitishh@gmail.com">being.nitishh@gmail.com</a>.</p>
      </section>
    `,
  },
  {
    path: "/terms",
    title: "Terms of Use",
    description:
      "Terms of Use for LabelTrim, an independent browser-based Flipkart shipping-label PDF cropping tool.",
    eyebrow: "Legal",
    heading: "Terms of Use",
    intro:
      "These terms govern your use of LabelTrim. By using the site, you agree to use it lawfully and to check your printed output before dispatch.",
    body: `
      <p class="updated">Last updated: January 2, 2027</p>
      <section class="content-section">
        <h2>1. The service</h2>
        <p>LabelTrim provides browser-based tools and educational content for preparing shipping-label PDFs. It is an independent tool and is not affiliated with, endorsed by, or sponsored by Flipkart. Flipkart is a trademark of Flipkart Internet Pvt. Ltd.</p>
      </section>
      <section class="content-section">
        <h2>2. Acceptable use</h2>
        <p>You may use LabelTrim to process PDFs you are authorised to use. Do not use the site to violate applicable law, infringe another person&apos;s rights, distribute malicious code, interfere with the service, or attempt unauthorised access.</p>
      </section>
      <section class="content-section">
        <h2>3. Your files and review</h2>
        <p>You are responsible for the PDFs you select and for checking the converted output. Review addresses, order details, barcodes, page order, and crop boundaries before printing or dispatch. LabelTrim does not verify the accuracy of Flipkart&apos;s source document or your order information.</p>
      </section>
      <section class="content-section">
        <h2>4. Printer and marketplace requirements</h2>
        <p>Paper size, printer drivers, thermal-printer settings, and marketplace requirements can vary. Follow the current instructions from Flipkart Seller Hub and your printer manufacturer. A successful preview does not guarantee that every printer or courier will accept the output.</p>
      </section>
      <section class="content-section">
        <h2>5. Availability and warranty</h2>
        <p>The service is provided on an “as is” and “as available” basis. To the extent permitted by law, LabelTrim disclaims warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not promise uninterrupted availability or that the tool will produce a particular result for every PDF.</p>
      </section>
      <section class="content-section">
        <h2>6. Limitation of liability</h2>
        <p>To the extent permitted by law, LabelTrim and its operators will not be liable for indirect, incidental, special, or consequential losses arising from use of the site, including lost orders, misprints, or delays caused by incorrect settings or source files.</p>
      </section>
      <section class="content-section">
        <h2>7. Changes and contact</h2>
        <p>We may update these terms or the service. Continued use after an update means you accept the revised terms. Questions can be sent to <a href="mailto:being.nitishh@gmail.com">being.nitishh@gmail.com</a>. Advertising and cookie practices are described in the <a href="/privacy-policy">Privacy Policy</a>.</p>
      </section>
    `,
  },
  {
    path: "/how-to-use",
    title: "How to Use LabelTrim",
    description:
      "Step-by-step instructions for converting a Flipkart Seller Hub label PDF into a 4×6 thermal-ready PDF with LabelTrim.",
    eyebrow: "Guide",
    heading: "How to use LabelTrim",
    intro:
      "Use this checklist to go from a combined Flipkart label PDF to a reviewed 4×6 PDF that is ready for a thermal printer.",
    body: `
      <section class="content-section">
        <h2>Before you start</h2>
        <p>Download the combined label-and-invoice PDF from Flipkart Seller Hub using the bulk “Print Label” option. Keep the original PDF unchanged. Make sure your thermal printer has 4×6 inch label paper loaded and that you know how to print a test page.</p>
      </section>
      <section class="content-section">
        <h2>Step 1: Open the cropper</h2>
        <p>Open <a href="/">LabelTrim</a>. Drop your PDF onto the upload area or click to browse. You can also use the three-page demo batch if you want to try the workflow without a customer file.</p>
      </section>
      <section class="content-section">
        <h2>Step 2: Review the scan</h2>
        <p>LabelTrim reads the pages in your browser and shows a crop plan. Check the preview, page order, and the per-page status indicators. “Anchor found” means the text-based split was located; “Fallback crop” means fixed coordinates were used; “Needs review” means a warning should be checked.</p>
      </section>
      <section class="content-section">
        <h2>Step 3: Adjust only if needed</h2>
        <p>Open “Crop calibration” if your sample needs a different label boundary. The left edge, right edge, top margin, and anchor offset are measured in PDF points. Reset to the calibrated defaults if you want to return to the starting values.</p>
      </section>
      <section class="content-section">
        <h2>Step 4: Convert and download</h2>
        <p>Choose the conversion button. LabelTrim creates a new PDF with 288×432 point pages, which equal 4×6 inches at 72 points per inch. The download starts automatically in supported browsers; if it does not, use the download button after conversion.</p>
      </section>
      <section class="content-section">
        <h2>Step 5: Print one test label</h2>
        <p>In the print dialog, select 4×6 inch portrait paper and choose “Actual size” or “100%”, not “Fit to page”. Print one label, check that the barcode scans and the address is complete, and then print the batch.</p>
      </section>
      <div class="content-card content-cta">
        <h2>Need a troubleshooting checklist?</h2>
        <p>See <a href="/guides/thermal-printer-settings">thermal printer settings</a> and our <a href="/guides/label-quality-checklist">label quality checklist</a>.</p>
      </div>
    `,
  },
  {
    path: "/faq",
    title: "Frequently Asked Questions",
    description:
      "Answers about LabelTrim PDF cropping, Flipkart labels, 4×6 printing, privacy, cookies, and contact.",
    eyebrow: "Help centre",
    heading: "Frequently asked questions",
    intro:
      "Quick answers about using LabelTrim with Flipkart shipping labels and thermal printers.",
    body: `
      <section class="content-section">
        <h2>What file should I upload?</h2>
        <p>Upload a PDF, such as the combined label-and-invoice file you download from Flipkart Seller Hub&apos;s bulk “Print Label” option. LabelTrim accepts PDF files; it is not designed for screenshots or image-only batches.</p>
      </section>
      <section class="content-section">
        <h2>Does LabelTrim upload my PDF?</h2>
        <p>No PDF upload is part of the cropping workflow. The file is read and processed in your browser, and the converted file is downloaded to your device. Advertising and tag-management scripts are separate; see our <a href="/privacy-policy">Privacy Policy</a> for details.</p>
      </section>
      <section class="content-section">
        <h2>What page size does the output use?</h2>
        <p>The output pages are 288×432 PDF points, which is 4×6 inches at 72 points per inch. Print at 100% or Actual size with 4×6 inch paper. Do not use Fit to page if you need the original dimensions.</p>
      </section>
      <section class="content-section">
        <h2>Why did a page use a fallback crop?</h2>
        <p>A fallback is used when the expected text anchor is not available, such as when a page has no usable text layer. Review the preview and calibration before converting. If the source page is damaged or truncated, download a fresh copy from Seller Hub.</p>
      </section>
      <section class="content-section">
        <h2>Can I change the crop after converting?</h2>
        <p>Review and adjust the crop plan before conversion. After conversion, start a new file or upload the source PDF again if you need to change the crop and create a new output.</p>
      </section>
      <section class="content-section">
        <h2>Why is my barcode not scanning?</h2>
        <p>Check that you printed from the PDF at Actual size, that the paper is correctly loaded, and that the barcode area is not blurred or obscured. Try a different print darkness setting and print a test label. See the <a href="/guides/label-quality-checklist">quality checklist</a>.</p>
      </section>
      <section class="content-section">
        <h2>Is LabelTrim affiliated with Flipkart?</h2>
        <p>No. LabelTrim is not affiliated with Flipkart. Flipkart is a trademark of Flipkart Internet Pvt. Ltd.</p>
      </section>
      <section class="content-section">
        <h2>How do advertising cookies work here?</h2>
        <p>LabelTrim uses Google AdSense and Google Tag Manager. Google and third-party ad providers may use cookies. You can manage personalised ads through <a href="https://adssettings.google.com/" rel="noopener noreferrer">Google Ads Settings</a> and control cookies in your browser. More detail is in the <a href="/privacy-policy">Privacy Policy</a>.</p>
      </section>
      <section class="content-section">
        <h2>How can I contact you?</h2>
        <p>Email <a href="mailto:being.nitishh@gmail.com">being.nitishh@gmail.com</a>. Please do not include customer names, full addresses, or complete label PDFs.</p>
      </section>
    `,
  },
  {
    path: "/guides/flipkart-label-printing",
    title: "Flipkart Label Printing: A Complete Seller Guide",
    description:
      "Learn how to download, crop, convert, print, and check Flipkart shipping labels for a thermal-printer workflow.",
    eyebrow: "Flipkart label printing guide",
    heading: "Flipkart label printing, start to finish",
    intro:
      "A practical workflow for sellers who receive combined label PDFs and need clean labels for packing and dispatch.",
    body: `
      <p class="updated">Guide · Label preparation and printing</p>
      <section class="content-section">
        <h2>Understand the source file</h2>
        <p>Flipkart Seller Hub can provide a combined PDF for a batch of orders. A page may contain a shipping label together with invoice or order information. Before printing, decide whether you need the whole page or only the shipping-label region.</p>
        <p>Keep the original download as your source of truth. LabelTrim creates a separate output file, so you can compare the converted labels with the original if something looks wrong.</p>
      </section>
      <section class="content-section">
        <h2>Prepare the batch</h2>
        <ol class="content-steps">
          <li><strong>Download the combined PDF</strong> from Seller Hub&apos;s bulk “Print Label” option.</li>
          <li><strong>Open LabelTrim</strong> and upload the PDF, or use the demo to practise.</li>
          <li><strong>Inspect the preview</strong> and check each page&apos;s crop status and warnings.</li>
          <li><strong>Convert the batch</strong> to a new 4×6 PDF and download it.</li>
          <li><strong>Print a test label</strong> before printing every page.</li>
        </ol>
      </section>
      <section class="content-section">
        <h2>Check the label before dispatch</h2>
        <p>Confirm that the order number, destination, and barcode are readable and belong to the parcel. Make sure the label is attached to the correct package and is not covered by tape, packing material, or another label.</p>
        <p>If a page has an unexpected crop or a missing text layer, do not assume the output is correct. Review the source PDF and the <a href="/guides/label-quality-checklist">quality checklist</a>.</p>
      </section>
      <section class="content-section">
        <h2>Printing tips</h2>
        <ul class="content-list">
          <li>Use the paper size and orientation recommended for your thermal printer.</li>
          <li>Select Actual size or 100% rather than Fit to page.</li>
          <li>Print from the PDF, not from a screenshot or a photographed label.</li>
          <li>Check current Seller Hub and courier instructions before dispatch.</li>
        </ul>
      </section>
      ${guideCta}
    `,
  },
  {
    path: "/guides/thermal-printer-settings",
    title: "Thermal Printer Settings for Shipping Labels",
    description:
      "Set up a thermal printer for 4×6 shipping labels: paper size, actual-size printing, orientation, darkness, and test prints.",
    eyebrow: "Printer setup guide",
    heading: "Thermal printer settings that prevent scaling",
    intro:
      "Most label-printing problems start in the print dialog or printer driver. These settings help keep a 4×6 label at its intended size.",
    body: `
      <p class="updated">Guide · Thermal printers and PDF printing</p>
      <section class="content-section">
        <h2>Start with the paper</h2>
        <p>Load label paper that matches the size you intend to print. For LabelTrim&apos;s output, that is 4×6 inches in portrait orientation: 4 inches wide and 6 inches high. Check the printer driver&apos;s paper-size list as well as the physical roll or sheet.</p>
        <p>If your driver does not show exactly 4×6, create a custom paper size using the dimensions in your printer manual. Do not substitute an A4 setting without checking the result.</p>
      </section>
      <section class="content-section">
        <h2>Use Actual size or 100%</h2>
        <p>In the PDF viewer&apos;s print dialog, look for Scale, Size options, or Page sizing. Choose Actual size or 100%. “Fit to page”, “Shrink to fit”, and similar options can reduce the label and alter barcode dimensions.</p>
        <p>Turn off any custom rotation unless your printer and label require it. Portrait is the normal choice for a 4×6 label.</p>
      </section>
      <section class="content-section">
        <h2>Adjust print quality carefully</h2>
        <p>Thermal-printer darkness, speed, and media settings affect readability. Start with the manufacturer&apos;s recommended settings for your label stock. If a barcode is faint, increase darkness gradually rather than making extreme changes that can cause smearing or paper feeding problems.</p>
        <ul class="content-list">
          <li>Print a single test label first.</li>
          <li>Check that edges are not clipped and the barcode has a quiet zone.</li>
          <li>Scan the test label with the same device used at dispatch.</li>
          <li>Revisit settings if you change paper, driver, or PDF viewer.</li>
        </ul>
      </section>
      <section class="content-section">
        <h2>When the printout is still wrong</h2>
        <p>Check the PDF page dimensions, the printer driver&apos;s paper size, and the viewer&apos;s scale setting one at a time. Our <a href="/guides/label-sizes">label sizes guide</a> explains the 4×6 dimensions, and the <a href="/guides/label-quality-checklist">quality checklist</a> covers common symptoms.</p>
      </section>
      ${guideCta}
    `,
  },
  {
    path: "/guides/label-sizes",
    title: "Shipping Label Sizes: 4×6, A4, and PDF Points",
    description:
      "Understand common shipping-label sizes, 4×6 inch dimensions, A4 source pages, and PDF points for LabelTrim.",
    eyebrow: "Paper and PDF guide",
    heading: "A practical guide to shipping label sizes",
    intro:
      "Inches, millimetres, and PDF points describe the same page in different ways. Knowing the conversion helps you choose the right printer settings.",
    body: `
      <p class="updated">Guide · Label dimensions and PDF geometry</p>
      <section class="content-section">
        <h2>4×6 inches is the LabelTrim output</h2>
        <p>LabelTrim builds output pages that are 288×432 PDF points. PDF points use 72 points per inch, so 288 points is 4 inches and 432 points is 6 inches. In metric units, 4×6 inches is approximately 101.6×152.4 millimetres.</p>
        <p>This is the page size of the converted PDF. Your thermal printer still needs matching paper and a matching driver setting.</p>
      </section>
      <section class="content-section">
        <h2>A4 is commonly used for source batches</h2>
        <p>An A4 page is approximately 210×297 millimetres, or 595×842 PDF points at the standard portrait dimensions used by LabelTrim. A combined Seller Hub PDF may place a label and invoice information on an A4 page. Cropping or rebuilding the label region changes the output page, not the original download.</p>
      </section>
      <section class="content-section">
        <h2>Label sizes can vary</h2>
        <p>Shipping labels are not all identical. Some marketplaces, couriers, and sellers use different widths, heights, or label-stock layouts. Check the current instructions for your order channel and printer before assuming that every label should be 4×6 inches.</p>
        <ul class="content-list">
          <li>Measure the printable area, not just the paper roll width.</li>
          <li>Allow room for margins and the barcode quiet zone.</li>
          <li>Use the PDF page size and the printer paper size together.</li>
          <li>Test a label before running a large batch.</li>
        </ul>
      </section>
      <section class="content-section">
        <h2>Why scaling matters</h2>
        <p>Scaling a label non-uniformly can distort text and barcode bars. Uniform scaling changes the whole label proportionally, but it can still make a barcode too small to scan reliably. Use Actual size when possible and verify with a scan.</p>
      </section>
      ${guideCta}
    `,
  },
  {
    path: "/guides/packing-and-dispatch",
    title: "Packing and Dispatch Checklist for Flipkart Sellers",
    description:
      "A practical packing and dispatch checklist covering label placement, barcode visibility, parcel checks, and courier handoff.",
    eyebrow: "Packing and dispatch guide",
    heading: "Packing and dispatch: protect the label and the parcel",
    intro:
      "A clear label is only one part of a smooth dispatch. Use this checklist to connect printing, packing, and courier handoff.",
    body: `
      <p class="updated">Guide · Packing desk workflow</p>
      <section class="content-section">
        <h2>Match the label to the parcel</h2>
        <p>Before packing, check the order number and destination against the item you are preparing. Print or place the label only after you are confident that it belongs to that parcel. For multi-item orders, follow your normal Seller Hub and courier instructions for handling each item.</p>
      </section>
      <section class="content-section">
        <h2>Pack without hiding the label</h2>
        <ol class="content-steps">
          <li>Place the parcel on a clean, flat surface.</li>
          <li>Attach the label to a flat, accessible part of the package.</li>
          <li>Keep the barcode and address visible; avoid covering them with tape or packing material.</li>
          <li>Add any required packing slip or courier documentation according to your workflow.</li>
          <li>Recheck the order number before sealing the parcel.</li>
        </ol>
      </section>
      <section class="content-section">
        <h2>Prepare for handoff</h2>
        <p>Confirm the parcel is secure and the label is readable. Follow the pickup or drop-off process supplied by your courier or Flipkart. Keep a record of dispatch if your workflow requires one, and do not rely on a printed label alone to confirm that an order was accepted.</p>
      </section>
      <section class="content-section">
        <h2>If something is wrong</h2>
        <p>If a label is torn, blurred, or attached to the wrong parcel, stop and correct it before handoff. Reprint from the reviewed PDF rather than making an uncontrolled copy. For printing help, see <a href="/guides/thermal-printer-settings">thermal printer settings</a> and the <a href="/guides/label-quality-checklist">quality checklist</a>.</p>
      </section>
      ${guideCta}
    `,
  },
  {
    path: "/guides/label-quality-checklist",
    title: "Flipkart Label Quality Checklist",
    description:
      "Check Flipkart shipping labels for cropping, barcode readability, page size, address completeness, and dispatch readiness.",
    eyebrow: "Quality checklist",
    heading: "Label quality checklist",
    intro:
      "Use this checklist before printing a batch or handing a parcel to a courier. It covers the most common label and printing failures.",
    body: `
      <p class="updated">Guide · Pre-print and pre-dispatch checks</p>
      <section class="content-section">
        <h2>Check the source and crop</h2>
        <ul class="content-list">
          <li>Is the PDF the current batch you intended to process?</li>
          <li>Does each preview show the complete shipping-label region?</li>
          <li>Are any pages marked as fallback or needing review?</li>
          <li>Is the address complete in both the source and the converted output?</li>
        </ul>
      </section>
      <section class="content-section">
        <h2>Check the printed label</h2>
        <ul class="content-list">
          <li>Did you select Actual size or 100% instead of Fit to page?</li>
          <li>Is the paper size 4×6 inches, or the size required by your workflow?</li>
          <li>Are the barcode, order number, and destination readable?</li>
          <li>Has one test label been scanned successfully?</li>
          <li>Is the label free of smears, tears, tape, and packing material?</li>
        </ul>
      </section>
      <section class="content-section">
        <h2>Check packing and dispatch</h2>
        <p>Match the label to the correct parcel, keep the barcode visible, and follow the current courier or Seller Hub handoff instructions. If a label is incorrect, reprint it from the reviewed source rather than guessing at a crop.</p>
      </section>
      <section class="content-section">
        <h2>Common fixes</h2>
        <p><strong>Small or scaled label:</strong> change the print setting to Actual size. <strong>Blurred barcode:</strong> check paper, darkness, and printer alignment. <strong>Clipped address:</strong> review the crop and re-download the source if the original is truncated. More detail is in the <a href="/guides/flipkart-label-printing">Flipkart label printing guide</a>.</p>
      </section>
      ${guideCta}
    `,
  },
];
