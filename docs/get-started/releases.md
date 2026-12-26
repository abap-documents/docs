# Releases

Every library comes in two branches, and you pull the one that fits your system.

| Your system | Branch |
| --- | --- |
| ABAP Cloud | `main` |
| Standard ABAP from release 7.50 on | `main` |
| Standard ABAP from 7.02 to 7.40 | `702` |

## Install a fixed revision

Choose a tag in abapGit to keep the same source between systems. For a 7.02 installation use the matching tag in the right column. Check the changelog of each library before you upgrade. A release records source and automated test results. SAP verification is tracked in the [compatibility matrix](./testing#sap-compatibility-matrix).

<!-- generated:start - written by npm run generate:releases, do not edit -->

::: v-pre

| Library | Main source | Downport |
| --- | --- | --- |
| abap-branding - [merged](#merged-libraries) | [v0.1.0](https://github.com/abap-documents/abap-branding/releases/tag/v0.1.0) | [v0.1.0-702](https://github.com/abap-documents/abap-branding/tree/v0.1.0-702) |
| abap-business-documents | [v0.6.0](https://github.com/abap-documents/abap-business-documents/releases/tag/v0.6.0) | [v0.6.0-702](https://github.com/abap-documents/abap-business-documents/tree/v0.6.0-702) |
| abap-chart | [v0.6.0](https://github.com/abap-documents/abap-chart/releases/tag/v0.6.0) | [v0.6.0-702](https://github.com/abap-documents/abap-chart/tree/v0.6.0-702) |
| abap-document-archive - [merged](#merged-libraries) | [v0.1.0](https://github.com/abap-documents/abap-document-archive/releases/tag/v0.1.0) | [v0.1.0-702](https://github.com/abap-documents/abap-document-archive/tree/v0.1.0-702) |
| abap-document-checks - [merged](#merged-libraries) | [v0.1.0](https://github.com/abap-documents/abap-document-checks/releases/tag/v0.1.0) | [v0.1.0-702](https://github.com/abap-documents/abap-document-checks/tree/v0.1.0-702) |
| abap-document-flow - [merged](#merged-libraries) | [v0.1.0](https://github.com/abap-documents/abap-document-flow/releases/tag/v0.1.0) | [v0.1.0-702](https://github.com/abap-documents/abap-document-flow/tree/v0.1.0-702) |
| abap-docx | [v0.6.0](https://github.com/abap-documents/abap-docx/releases/tag/v0.6.0) | [v0.6.0-702](https://github.com/abap-documents/abap-docx/tree/v0.6.0-702) |
| abap-einvoice | [v0.6.0](https://github.com/abap-documents/abap-einvoice/releases/tag/v0.6.0) | [v0.6.0-702](https://github.com/abap-documents/abap-einvoice/tree/v0.6.0-702) |
| abap-html | [v0.3.0](https://github.com/abap-documents/abap-html/releases/tag/v0.3.0) | [v0.3.0-702](https://github.com/abap-documents/abap-html/tree/v0.3.0-702) |
| abap-label | [v0.6.0](https://github.com/abap-documents/abap-label/releases/tag/v0.6.0) | [v0.6.0-702](https://github.com/abap-documents/abap-label/tree/v0.6.0-702) |
| abap-layout - [merged](#merged-libraries) | [v0.2.0](https://github.com/abap-documents/abap-layout/releases/tag/v0.2.0) | [v0.2.0-702](https://github.com/abap-documents/abap-layout/tree/v0.2.0-702) |
| abap-output | [v0.4.0](https://github.com/abap-documents/abap-output/releases/tag/v0.4.0) | [v0.4.0-702](https://github.com/abap-documents/abap-output/tree/v0.4.0-702) |
| abap-pdf | [v0.10.0](https://github.com/abap-documents/abap-pdf/releases/tag/v0.10.0) | [v0.10.0-702](https://github.com/abap-documents/abap-pdf/tree/v0.10.0-702) |
| abap-sap-integration | [v0.2.1](https://github.com/abap-documents/abap-sap-integration/releases/tag/v0.2.1) | [v0.2.1-702](https://github.com/abap-documents/abap-sap-integration/tree/v0.2.1-702) |
| abap-templates - [merged](#merged-libraries) | [v0.1.0](https://github.com/abap-documents/abap-templates/releases/tag/v0.1.0) | [v0.1.0-702](https://github.com/abap-documents/abap-templates/tree/v0.1.0-702) |
| abap-textblocks | [v0.3.0](https://github.com/abap-documents/abap-textblocks/releases/tag/v0.3.0) | [v0.3.0-702](https://github.com/abap-documents/abap-textblocks/tree/v0.3.0-702) |
| samples | [v0.2.0](https://github.com/abap-documents/samples/releases/tag/v0.2.0) | [v0.2.0-702](https://github.com/abap-documents/samples/tree/v0.2.0-702) |

:::

<!-- generated:end -->

The [document apps](./apps) follow a separate release cycle and use the abap2UI5 framework.

## Merged libraries

On `main` and `702`, the classes of six small libraries are part of three bigger ones. Calling code stays as it is: five of them moved unchanged, and `zabapdoc_cl_adoc_templates` only got a fix - it now compares the language without regard to case.

| Class | Its own repository, with its tag | Now part of |
| --- | --- | --- |
| `zabapdoc_cl_adoc_brand` | abap-branding, [v0.1.0](https://github.com/abap-documents/abap-branding/tree/v0.1.0) | abap-business-documents |
| `zabapdoc_cl_adoc_checks` | abap-document-checks, [v0.1.0](https://github.com/abap-documents/abap-document-checks/tree/v0.1.0) | abap-business-documents |
| `zabapdoc_cl_adoc_flow` | abap-document-flow, [v0.1.0](https://github.com/abap-documents/abap-document-flow/tree/v0.1.0) | abap-business-documents |
| `zabapdoc_cl_adoc_layout` | abap-layout, [v0.2.0](https://github.com/abap-documents/abap-layout/tree/v0.2.0) | abap-business-documents |
| `zabapdoc_cl_adoc_templates` | abap-templates, [v0.1.0](https://github.com/abap-documents/abap-templates/tree/v0.1.0) | abap-textblocks |
| `zabapdoc_cl_adoc_archive` | abap-document-archive, [v0.1.0](https://github.com/abap-documents/abap-document-archive/tree/v0.1.0) | abap-output |

No tag of abap-business-documents, abap-textblocks or abap-output holds these classes yet: every tag in the tables of this page is older than the merge. The changelogs of the three libraries name the release that brings them - 0.7.0 of abap-business-documents, 0.4.0 of abap-textblocks and 0.5.0 of abap-output - and none of these is tagged. So there are two installations that fit together:

- **From tags.** Pull the three libraries at their tags and every small library you use from its own repository at its tag, with `-702` on an older system. At its tags from 0.3 on, abap-business-documents needs abap-branding, abap-templates and abap-document-checks pulled first.
- **From `main` or `702`.** Pull the three libraries only. Uninstall the packages of the small libraries first, so that each class belongs to one package only. abap-business-documents no longer needs abap-templates there.

Do not mix the two. The chapters and the reference of this site describe `main`.

The Python archive example moved with its class: it is `worker/archive.py` of abap-output. The JavaScript renderer `layout.mjs` and its fonts are in the repository abap-layout - see [Document layouts](../abap-layout/).

## What differs between them

Nothing in function: the branch `702` is the source of `main` in the syntax of release 7.02.
Nobody writes it - on every push to `main`, a workflow of the library rewrites the source with
the downport of [abaplint](https://abaplint.org) and pushes the result to `702`. Newer syntax,
such as inline declarations and constructor expressions like `NEW` and `VALUE`, becomes
statements that 7.02 knows. The classes, their methods and their
parameters are the same, so the pages of this site hold for both branches.

What makes this possible is written into the code of `main`:

- **Only API that both worlds have.** The libraries call the system only through their own
  context class, and the code is linted against the API that is released in ABAP Cloud *and*
  available in 7.02.
- **No construct the downport cannot rewrite**, for example no method with `RETURNING` next to
  `EXPORTING` or `CHANGING`, which does not compile before 7.40.

## How both are checked

- `main` is linted as Standard ABAP 7.50 and as ABAP Cloud.
- The downport is linted as 7.02, before it is pushed to `702`.
- The unit tests run twice: on `main` and on the downported source.

What a green run proves - and what it does not - is on
[How the libraries are tested](./testing).

## Which commit this site describes

Every chapter is written against one commit of its library's `main`, named in
[`.github/upstream.json`](https://github.com/abap-documents/docs/blob/main/.github/upstream.json)
of this site. The reference is generated from the same commits.
