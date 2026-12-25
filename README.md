# docs

The documentation of the libraries of [abap-documents](https://github.com/abap-documents) - one
site for all of them.

**The site: <https://abap-documents.github.io/docs/>**

> **Status: first state.** The site builds and its checks run; [TODO.md](TODO.md) is the list
> of tasks it is built by, in their order, and says which are done.

## What it is

One site, built by [VitePress](https://vitepress.dev) from this repository and published on
GitHub Pages. Every library has a chapter; what all of them share - installation, releases, how
they are tested - is said once.

## Who it is for

Developers who use the libraries. A page answers a question somebody has while writing code:
how do I print a table over several pages, how do I write an XRechnung, what does this
parameter do.

## What is written where

| Place | Holds |
| --- | --- |
| The README of a library | What it is, how to install it, one example. Short |
| This site | Everything else: the guide of each library, its reference, the samples |
| `AGENTS.md` of a library | How its code is built and tested - for whoever changes it |

Nothing is said twice. A README links to its chapter here instead of repeating it.

## The chapters

| Chapter | Pages |
| --- | --- |
| Get started | Installation with abapGit, the releases (ABAP Cloud, Standard ABAP from 7.50, the branch `702`), how the libraries are tested, license |
| abap-pdf | A form is a class, printing, the editor, texts and tables, images and fonts, barcodes, PDF/A and attachments, ZUGFeRD files, tagged PDF, signatures, languages, password protection, a page of an existing PDF, the start from an Adobe form |
| abap-einvoice | Creating, reading and validating an invoice, the formats and profiles - written as the library gets them |
| abap-docx | Filling a template, placeholders, repeats and conditions, images, creating and reading a document - written as the library gets them |
| abap-label | Building a label, barcodes, the preview - written as the library gets them |
| abap-chart | The data, the chart types, titles and axes, colors, a chart in a PDF - written as the library gets them |
| Samples | The sample programs, each with what it shows |
| Reference | The public methods of every library, generated from their source |

A chapter is added with every library.

## What keeps it right

A documentation has no compiler for its prose, but some things in it can be decided, and those
are decided before a change is merged:

- **The site builds.**
- **Every ABAP example compiles** against the libraries it names, at the commits this
  repository pins.
- **Every class and method named on a page exists** in the library.
- **The reference is generated**, never typed, and a check fails when it is stale.
- **No dead link**, inside the site and into the repositories.
- **A page documents what exists.** Nothing planned is described as if it were there.

## License

MIT - see [LICENSE](LICENSE).

## German reading edition

The German navigation opens a static snapshot of the guides under docs/public/deutsch. Most pages are a local machine translation of the rendered guides with the Argos Translate English to German model 1.3, and their language is unreviewed; the pages of the merged libraries and of get-started were rewritten by hand. Code blocks and signatures are copied from the original pages. Check the original linked above each article for authoritative technical detail.

The reference has no German copy: it is generated from the classes at their pins, so a copy would be out of date with every moved pin. The German pages link to the English reference.

`node scripts/translations.mjs` fails when an English guide or its German page changed: review both, then run it with `--record`.
