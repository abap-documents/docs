# Document apps

Use a sample document in the hosted tools. For an SAP installation, follow the dependency links in each repository and start the installed app on your abap2UI5 endpoint.

| Browser app | Task | Repository |
| --- | --- | --- |
| [Document Studio](https://abap-documents.github.io/app-document-studio/) | Open tools, star templates and compare German and English text. | [Install](https://github.com/abap-documents/app-document-studio) |
| [PDF form editor](https://abap-documents.github.io/app-pdf-form-editor/) | Design PDF forms in the browser. | [Install](https://github.com/abap-documents/app-pdf-form-editor) |
| [Word templates](https://abap-documents.github.io/app-docx-template-editor/) | Inspect fields, generate ABAP types and fill a delivery note. | [Install](https://github.com/abap-documents/app-docx-template-editor) |
| [E-invoice viewer](https://abap-documents.github.io/app-einvoice-viewer/) | Extract XML and review validation findings. | [Install](https://github.com/abap-documents/app-einvoice-viewer) |
| [Label editor](https://abap-documents.github.io/app-label-editor/) | Position text and barcodes and export ZPL. | [Install](https://github.com/abap-documents/app-label-editor) |
| [Chart editor](https://abap-documents.github.io/app-chart-editor/) | Build charts and dated trends from CSV. | [Install](https://github.com/abap-documents/app-chart-editor) |
| [Text blocks](https://abap-documents.github.io/app-textblock-editor/) | Reuse paragraphs in PDF, Word and HTML. | [Install](https://github.com/abap-documents/app-textblock-editor) |
| [HTML editor](https://abap-documents.github.io/app-html-editor/) | Preview a report or email body and export its source. | [Install](https://github.com/abap-documents/app-html-editor) |

## Try a complete workflow

1. Open Studio and edit a translation. Keep the same placeholders on both sides. Save a draft, submit it for review and approve the unchanged version.
2. Export a language as TXT and open it in the text block or HTML editor. Enter a value for each field. Choose Preview and inspect the output before downloading.
3. For Word, use Delivery example and paste the resolved text into the optional note. The sample supplies the repeated items. A replacement image requires a picture with alternative text `{LOGO}` in a compatible delivery template.

Studio saves favorites, recent tools and explicitly saved versions in browser storage shared by the Pages origin. Export individual versions as JSON before clearing storage. Review labels and validity dates are for planning. They do not enforce permissions or control publication.

## Output checks

- The [label grid](https://abap-documents.github.io/app-label-editor/tools.html) positions anchors. Match dimensions and resolution in the editor and paste the rows before checking SVG or downloading ZPL.
- The [invoice comparison](https://abap-documents.github.io/app-einvoice-viewer/tools.html) uses the printed amount you type and the amount due read from the extracted XML. Review PDF includes all findings, even when the table is filtered.
- Open a [Word business template](https://github.com/abap-documents/templates/tree/main/word) and supply one item per line. Each row contains material, description, quantity and EUR amount separated by semicolons. The example uses a sample address, date and document number.
- Chart trends accept YYYYMMDD, volume and rate separated by semicolons. Leave a missing measurement blank. Use PDF preview to inspect the vector output. Excel ABAP downloads code for the chart data. Run it with [abap2xlsx](https://github.com/abap2xlsx/abap2xlsx) installed separately.

## Compatibility

Each app checks the source on `main` as Standard ABAP 7.50 and ABAP Cloud. A separate workflow generates and lints a copy for 7.02. On older systems use the app's `702` branch with compatible versions of abap2UI5, the controls and the libraries. For fixed installations, select the matching release and `-702` tag in abapGit. The app README lists the required repositories.

Unit tests exercise transpiled ABAP. Chromium checks the browser examples. Browser storage, the layout grid and PDF comparison belong to the hosted tools. SAP activation, device output and formal invoice compliance require separate verification.
