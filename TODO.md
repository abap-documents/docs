# TODO

The tasks this repository is built by, in their order. [README.md](README.md) says what the
result is; this file says how to get there. It is written so that it can be worked through
without further questions.

## How to work with this list

- **One task, one pull request.** Tick the task in the same change.
- **In the order given.** A task may rely on everything above it.
- **Everything is in English**, in American spelling.
- **A task is done when its "Done when" holds and `npm run check` is green.** Say which checks
  ran.
- **A page links only to pages that exist.** A chapter's pages are written together but
  committed task by task; a link to a page of a later task fails `check:links` (and the build)
  until that task is in. Write the chapter, then commit its tasks in order - the commit of its
  last task is the one that has to be green - or add such a link with the later task.
- **The reference (4.1) comes before the chapters**: their pages link to the reference page of a
  class, so it was generated first.
- **Where a task leaves a choice open**, take the simplest that meets "Done when" and write the
  decision into `AGENTS.md`.
- **Do not build what VitePress has.** The bar, the search, the sidebar, the outline and the
  home page are the default theme's, as they come. No component and no CSS that restyles them.

## Rules that hold for every task

1. **The site is written for people.** No prose aimed at an AI agent on a page; an agent reads
   `llms.txt`, which is generated.
2. **A page documents what exists** in the library at the pinned commit. What is planned is not
   described. A chapter for a library starts when the library has something to show.
3. **The source of a page is the library**: its public methods, their ABAP Doc, its tests, its
   `AGENTS.md`. Read the code before describing it; never describe a parameter from its name
   alone.
4. **Every fenced ABAP block that is a whole class or a whole method body compiles.** A fragment
   that cannot stand alone carries a marker comment above its fence that says why.
5. **Made-up data only** in examples: `ACME GmbH`, `Example AG`, the VAT id `DE123456789`. No
   real person, company or account.
6. **One sentence per idea, the important one first.** A page starts with what the reader can
   do after reading it, then shows the shortest example that works, then the details.
7. Every action in a workflow is pinned to a commit sha with the tag as a comment.

## 0 - The site

- [x] **0.1 VitePress.** `package.json` (`docs:dev`, `docs:build`, `docs:preview`, `check`),
  `.nvmrc`, `.gitignore`, `docs/.vitepress/config.mjs` with the title, the nav and a sidebar of
  the chapters of README, `docs/index.md` as the home page (`layout: home`). The default theme
  with one brand color and nothing else.
  *Done when:* `npm ci && npm run docs:build` builds a site with the home page and an empty
  page per chapter.
- [x] **0.2 Publishing.** A workflow builds the site on every push to `main` and publishes it on
  GitHub Pages; a second one runs `npm run check` on every pull request.
  *Done when:* the site is reachable under the Pages address of this repository, and the
  address is in README and in the description of the repository.
  *Open, for the owner:* turn Pages on in the settings (source: GitHub Actions) and put the
  address into the description of the repository - neither can be done from a pull request.
- [x] **0.3 The pins.** `.github/upstream.json` names every library with its repository and a
  commit. `scripts/upstream.mjs` checks them out under `.deps/` (ignored by git). Everything
  that reads a library reads it from there.
  *Done when:* the script checks out abap-pdf at its pin, and a second run does nothing.
- [x] **0.4 `AGENTS.md` and `CLAUDE.md`.** `AGENTS.md` is the single source of truth: the layout
  of the repository, the rules above, the checks and what each decides. `CLAUDE.md` only points
  to it.

## 1 - The checks

Each is a script under `scripts/`, a line in `npm run check`, and has a test under `test/` that
feeds it a page it must refuse.

- [x] **1.1 `test`: the sidebar against the pages.** Every entry of the sidebar has a page,
  every page is in the sidebar, the label of an entry is the first heading of its page.
- [x] **1.2 `check:examples`.** Extracts every fenced ABAP block that is a whole class into a
  folder and lints it with abaplint against the libraries under `.deps/`: it parses, and every
  class, method and parameter it names exists. A method body is wrapped into a class first.
  *Done when:* an example that names a method that does not exist fails the check.
- [x] **1.3 `check:api-names`.** Every `zabaputil_*` name in prose and in inline code - class,
  `class=>method`, `class->method` - exists in the library at its pin.
- [x] **1.4 `check:links`.** Reads the built site: every internal link has a target, every link
  into a repository of the family points to a file that exists at the pin.
- [x] **1.5 `generate:llms`.** Writes `llms.txt` (the pages with one sentence each) and a `.md`
  copy of every page into `docs/public/`, from the sidebar. Runs inside `docs:build`; the files
  are ignored by git.

## 2 - Get started

- [x] **2.1 Installation.** What abapGit is in two sentences, the pull of a library step by
  step, that no library needs another one installed first, how to update.
- [x] **2.2 Releases.** Which branch for which system: `main` for ABAP Cloud and Standard ABAP
  from 7.50 on, `702` for older ones; what differs between them (nothing in function).
- [x] **2.3 How the libraries are tested.** What a green run proves and what it does not, and
  which tools check the files the libraries write.
- [x] **2.4 License.** MIT, what `LICENSES-THIRD-PARTY.txt` is, and that no conformity with the
  law is assured for documents of tax law.

## 3 - The chapter abap-pdf

One page per line, each from the code of
[abap-pdf](https://github.com/abap-util/abap-pdf) at its pin, each with an example that
`check:examples` compiles and, where a picture says more, a picture of the result made by
running the example.

- [x] **3.1 Overview** - what the library does and the shortest form that prints.
- [x] **3.2 A form is a class** - the definition holds the data, the implementation the layout.
- [x] **3.3 Printing** - `print( )`, what comes back, a form in several languages.
- [x] **3.4 The editor** - what it is, where it runs, import and export of a class.
- [x] **3.5 Texts** - wrapping, alignment, markup, placeholders and their formats.
- [x] **3.6 Tables** - columns, sums, page breaks, carry-over, header rows.
- [x] **3.7 Headers, footers and page numbers.**
- [x] **3.8 Images and fonts** - PNG, JPEG, SVG; standard fonts and embedded TrueType fonts.
- [x] **3.9 Barcodes** - Code 128, GS1-128, EAN-13, QR, Data Matrix; quiet zones.
- [x] **3.10 PDF/A and attachments.**
- [x] **3.11 ZUGFeRD files** - `attach_invoice( )` and its levels; where the XML comes from.
- [x] **3.12 Tagged PDF** for screen readers.
- [x] **3.13 Signatures and password protection.**
- [x] **3.14 Right-to-left languages.**
- [x] **3.15 A page of an existing PDF** as a background or a letterhead.
- [x] **3.16 The start from an Adobe form** - what is converted, what is left out.
- [x] **3.17 Without a form** - the document, the page and the layout called directly.

*Done when (each):* the page is in the sidebar, its examples compile, and every method it names
exists.

## 4 - The reference

- [x] **4.1 `generate:reference`.** For every library: its public classes, their public methods
  with parameters, types, defaults and the text of their ABAP Doc - one page per class, written
  into `docs/reference/` between two marker lines. `check:reference` regenerates and compares
  byte for byte.
  *Done when:* a changed pin without a regenerated reference fails the check.
- [x] **4.2 A workflow** that moves the pins to the newest commit of each library once a day,
  regenerates the reference and opens a pull request when something changed.

## 5 - The chapter abap-einvoice

Each page is written when [abap-einvoice](https://github.com/abap-documents/abap-einvoice) has
what it describes - not before.

- [x] **5.1 Overview** - what an e-invoice is, the formats, what the library does.
- [x] **5.2 The invoice as data** - the model, field by field in groups.
- [x] **5.3 Creating** - `write( )`, syntaxes and profiles, the totals.
- [x] **5.4 Reading** - `read( )`, what is skipped.
- [x] **5.5 Validating** - `validate( )`, findings, which rules run for which profile.
- [x] **5.6 What is not supported.**

## 6 - The chapter abap-docx

Each page is written when [abap-docx](https://github.com/abap-documents/abap-docx) has what it
describes - not before.

- [x] **6.1 Overview** - what the library does and the shortest template that is filled.
- [x] **6.2 Filling a template** - `fill( )`, the placeholders and their formats, what happens
  to a name the data has no component for.
- [x] **6.3 Repeats and conditions** - a row or a block per row of a table, a repeat inside a
  repeat, what is kept and what is removed.
- [ ] **6.4 Images in a template.**
  *Not built yet* at the pin of abap-docx (images are tasks 4.1 and 4.2 of abap-docx) - not written.
- [ ] **6.5 Writing a template in Word** - what to watch for, and how to list the placeholders
  a template uses.
  *Written in part:* the page says what to watch for; listing the placeholders waits for
  `placeholders( )` in abap-docx (its task 5.3).
- [ ] **6.6 Creating a document without a template.**
  *Not built yet* at the pin of abap-docx (creating a document is phase 6 of abap-docx) - not written.
- [ ] **6.7 Reading a document.**
  *Not built yet* at the pin of abap-docx (reading a document is phase 5 of abap-docx) - not written.
- [x] **6.8 What is not supported.**

## 7 - The chapter abap-label

Each page is written when [abap-label](https://github.com/abap-documents/abap-label) has what
it describes - not before.

- [x] **7.1 Overview** - what a label printer takes instead of a PDF, and the shortest label.
- [x] **7.2 Building a label** - size and resolution, millimeters and dots, text, boxes and
  lines.
- [x] **7.3 Barcodes** - the types, module width and height, GS1 data.
- [x] **7.4 The preview** - `preview( )`, what it shows and what it does not.
- [x] **7.5 What is not supported** - sending the label to the printer is the caller's.

## 8 - The chapter abap-chart

Each page is written when [abap-chart](https://github.com/abap-documents/abap-chart) has what
it describes - not before. Every example has a picture of its chart, made by running it.

- [x] **8.1 Overview** - what the library does and the shortest chart.
- [x] **8.2 The data** - an internal table, the category, one series per value component.
- [x] **8.3 Bar charts** - vertical and horizontal, grouped and stacked.
- [x] **8.4 Line and pie charts.**
- [x] **8.9 Area, donut and scatter charts** - area (filled and stacked), donut (hole, total),
  scatter (a number as category, two value axes); added when abap-chart built them.
- [x] **8.5 Titles, axes, legend and number formats.**
- [x] **8.6 Colors** - the default palette and a palette of one's own.
- [x] **8.7 A chart in a PDF** - with abap-pdf.
- [x] **8.8 What is not supported.**

## 9 - Samples

- [x] **9.1 The samples page**, generated from
  [samples](https://github.com/abap-documents/samples) at its pin: every sample with its class,
  the sentence that says what it shows, and a link to its source. A check fails when the page
  is stale.

## 10 - Later

- [ ] **10.1 A chapter per library that is added**, as its tasks are written here.
- [ ] **10.2 The READMEs of the libraries** are cut down to what README says belongs there, each
  with a link to its chapter - a pull request in each library.
