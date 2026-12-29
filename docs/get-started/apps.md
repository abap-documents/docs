# Document apps

Use a sample document in the hosted tools. For an SAP installation, follow the dependency links in each repository and start the installed app on your abap2UI5 endpoint.

| Browser app | Task | Repository |
| --- | --- | --- |
| [Document Studio](https://abap-documents.github.io/app-document-studio/) | Open tools, star templates and compare two language versions. | [Install](https://github.com/abap-documents/app-document-studio) |
| [Document flow](https://abap-documents.github.io/app-document-studio/flow.html) | Review allocations and post simulated payments. | [Source](https://github.com/abap-documents/app-document-studio) |
| [Document archive](https://abap-documents.github.io/app-document-archive/) | Review and approve a local revision. | [Source](https://github.com/abap-documents/app-document-archive) |
| [Output manager](https://abap-documents.github.io/app-document-archive/output-manager/) | Retry and confirm simulated deliveries. | [Source](https://github.com/abap-documents/app-document-archive) |
| [Dynamic layout](https://abap-documents.github.io/app-pdf-form-editor/dynamic.html) | Bind a table and export PDF, Word and HTML. | [Renderer](https://github.com/abap-documents/abap-layout) |
| [Document Compare](https://abap-documents.github.io/app-document-compare/) | Compare local PDF, Word, HTML and text files. | [Source](https://github.com/abap-documents/app-document-compare) |
| [PDF form editor](https://abap-documents.github.io/app-pdf-form-editor/) | Design PDF forms in the browser. | [Install](https://github.com/abap-documents/app-pdf-form-editor) |
| [Word templates](https://abap-documents.github.io/app-docx-template-editor/) | Inspect fields, generate ABAP types and fill a delivery note. | [Install](https://github.com/abap-documents/app-docx-template-editor) |
| [E-invoice viewer](https://abap-documents.github.io/app-einvoice-viewer/) | Extract XML and review validation findings. | [Install](https://github.com/abap-documents/app-einvoice-viewer) |
| [Label editor](https://abap-documents.github.io/app-label-editor/) | Position text and barcodes and export ZPL. | [Install](https://github.com/abap-documents/app-label-editor) |
| [Chart editor](https://abap-documents.github.io/app-chart-editor/) | Build charts and dated trends from CSV. | [Install](https://github.com/abap-documents/app-chart-editor) |
| [Text blocks](https://abap-documents.github.io/app-textblock-editor/) | Reuse paragraphs in PDF, Word and HTML, or [frame one as an email body](https://abap-documents.github.io/app-textblock-editor/?frame=1) and export its source. | [Install](https://github.com/abap-documents/app-textblock-editor) |

## Start with one order

[Open an order project](https://abap-documents.github.io/app-document-studio/projects.html?template=quotation-ready).
Change the buyer, order ID and item rows. Select a message and save a revision before opening an editor. The six downloads share the same order. The correspondence preview is a separate editable starting point for the text block editor, which HTML opens with its email frame. Return a snapshot to keep selected editor fields with the order.

The browser demo keeps fictional bank details and tax IDs. Edit the dates, currency and individual VAT rates in the project. Use synthetic data only. Project revisions persist locally until removed. Transfers use the same tab and expire for import after one minute. Export JSON before moving to another browser.

See [installation and data flow](./business).

## Try a complete workflow

1. Open Studio and edit a translation. Keep the same placeholders on both sides. Save a draft, submit it for review and approve the unchanged version.
2. Export a language as TXT and open it in the text block editor; tick Email frame there for an HTML message. Enter a value for each field. Choose Preview and inspect the output before downloading.
3. For Word, use Delivery example and paste the resolved text into the optional note. The sample supplies the repeated items. A replacement image requires a picture with alternative text `{LOGO}` in a compatible delivery template.

Studio saves favorites, recent tools and explicitly saved versions in browser storage shared by the Pages origin. Export individual versions as JSON before clearing storage. Review labels and validity dates are for planning. They do not enforce permissions or control publication.

## Tier prices, remaining deliveries and payments

Under **Pricing and settlement**, a tier list such as `0=0,10=5,25=8` grants five percent from ten units and eight percent from 25 units. Studio first subtracts the fixed unit discount, then applies the tier and rounds the unit price to cents. In a partial delivery the tier of the quantity shown applies, so check the unit price before you split an order with an agreed price.

For a partial delivery, enter a new number and choose **Create remaining delivery**. Studio checks item, unit and the quantity still available within the current document path. When projects are edited in parallel, the leading system has to bring the posted deliveries together.

Enter payments and settled credit notes as positive amounts in the document currency. A credit balance stops the output, and a document that is settled in full cannot produce a dunning notice. The XML carries the sum of both in the field for amounts already paid; check that this fits the kind of invoice you issue.

## Fixed print view and editor originals

A fixed print view is also written as PDF, Word file and HTML, all three with the same page images; the text documents that are generated separately stay searchable. To keep the exact result of an editor, export the file there and select it in the project under **Original files (included in project ZIP)**. The files are placed unchanged in the folder `originals` of the ZIP archive. Check them before opening; they are not part of a team approval.

Unpack the output and choose the files under **Compare exported copies** to compare them with the current generation. A new generation replaces the comparison data.

## Output checks

- The [label grid](https://abap-documents.github.io/app-label-editor/tools.html) supports Shift-drag, snap spacing and approximate overlap warnings. Insert `{SERIAL}` for numbered JSON batches. Choose Open in editor and Replace from grid before checking SVG or downloading ZPL.
- The [invoice comparison](https://abap-documents.github.io/app-einvoice-viewer/tools.html) uses a labeled amount read from PDF text or the value you enter and the amount due read from the extracted XML. Review PDF includes all findings, even when the table is filtered.
- Open a [Word business template](https://github.com/abap-documents/templates/tree/main/word) and supply one item per line. Each row contains material, description, quantity and EUR amount separated by semicolons. The example uses a sample address, date and document number.
- [Workbook charts](https://abap-documents.github.io/app-chart-editor/tools.html) accept simple XLSX sheets with labels in A and values in B, without formulas or headers. Export a waterfall, horizontal chart or sparkline as SVG.
- Chart trends accept YYYYMMDD, volume and rate separated by semicolons. Leave a missing measurement blank. Use PDF preview to inspect the vector output. Excel ABAP downloads code for the chart data. Run it with [abap2xlsx](https://github.com/abap2xlsx/abap2xlsx) installed separately.

## Compatibility

Each app checks the source on `main` as Standard ABAP 7.50 and ABAP Cloud. A separate workflow generates and lints a copy for 7.02. On older systems use the app's `702` branch with compatible versions of abap2UI5, the controls and the libraries. For fixed installations, select the matching release and `-702` tag in abapGit. The app README lists the required repositories.

Unit tests exercise transpiled ABAP. Chromium checks the browser examples. Browser storage, the layout grid and PDF comparison belong to the hosted tools. SAP activation, device output and formal invoice compliance require separate verification.

## What an editor returns

Open an editor from a Studio project. Run its preview or processing action to apply your edits. Choose **Return snapshot to Studio** in the same tab, inspect the saved fields and save a project revision. Export that revision to move it to another browser. Returning an editor snapshot leaves the commercial order unchanged.

| Tool | What to keep | What to verify |
| --- | --- | --- |
| HTML and text | Source and placeholder values | Resolve nested dependencies for the chosen language and date. |
| Word | Form data and line values | Retain the original template separately. |
| Labels | Layout elements | Confirm dot density, overlap and scan quality on the actual device. |
| Charts | Title and data rows | Keep the original workbook for repeat imports. |
| Invoice | Review fields | Regenerate XML from the order. Recheck OCR candidates against the source before comparison. |

The PDF form editor runs separately. Retain the original PDF and export the edited copy from that editor.
