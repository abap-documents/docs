# Installation

You install a library of abap-documents with abapGit: one pull into a package of your system,
and the classes are there.

## abapGit in two sentences

[abapGit](https://abapgit.org) is the open-source Git client for ABAP: it reads the objects of a
Git repository and creates them in a package of your system. On ABAP Cloud it is part of the
ABAP Development Tools (the view *abapGit Repositories*); on Standard ABAP you run it as a
program.

## Pull a library

1. Create a package for the library, for example `ZPDF` (on ABAP Cloud a package of the
   software component you develop in).
2. In abapGit, add an online repository with the address of the library:

   | Library | Repository |
   | --- | --- |
   | abap-pdf | `https://github.com/abap-documents/abap-pdf` |
   | abap-einvoice | `https://github.com/abap-documents/abap-einvoice` |
   | abap-docx | `https://github.com/abap-documents/abap-docx` |
   | abap-label | `https://github.com/abap-documents/abap-label` |
   | abap-textblocks | `https://github.com/abap-documents/abap-textblocks` |
   | abap-html | `https://github.com/abap-documents/abap-html` |
   | abap-chart | `https://github.com/abap-documents/abap-chart` |

3. Choose the package of step 1 and the branch for your system: `main` on ABAP Cloud and on
   Standard ABAP from 7.50 on, `702` on older releases - see [Releases](./releases).
4. Pull. abapGit creates the classes in the package and activates them.

The classes keep their names (`zabapdoc_*`); the folder logic of every library is *prefix*, its
objects live under `/src/`.

## No library needs another one

Every library of the table above installs alone. Whatever a library needs from the system goes
through a context class of its own, which is part of its repository, so no other repository has
to be pulled first.

Two libraries can work together, and then both are installed:

- a ZUGFeRD or Factur-X file is a PDF of abap-pdf with the XML of abap-einvoice attached - see
  [ZUGFeRD files](/abap-pdf/zugferd);
- a chart of abap-chart is an SVG picture that abap-pdf can draw - see
  [A chart in a PDF](/abap-chart/chart-in-pdf).

abap-business-documents is built on six of these libraries and is pulled after them - see
[Installation and data flow](./business).

## Update

Pull again: abapGit shows which objects differ from the branch and brings the package to its
state. Before you pull into a system whose code calls a library, read what changed since your
last pull - the commits of the branch on GitHub.

## Excel workbooks

To read and generate XLSX files, use [abap2xlsx](https://github.com/abap2xlsx/abap2xlsx).
This independent project has its own release requirements and
[abapGit installation guide](https://abap2xlsx.github.io/abap2xlsx/abapGit-installation).
After installation, try the [Excel demos](https://github.com/abap2xlsx/demos).
