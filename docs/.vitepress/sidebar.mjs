// The sidebar of the site: one group per chapter of README.md.
// The checks and generate:llms read it from here - a page that is not
// listed is not part of the site. The part of the reference is generated
// (docs/reference/sidebar.json, npm run generate:reference).

import reference from '../reference/sidebar.json' with { type: 'json' };

export const sidebar = [
  {
    text: 'Get started',
    collapsed: false,
    items: [
      { text: 'Installation', link: '/get-started/' },
      { text: 'Releases', link: '/get-started/releases' },
      { text: 'How the libraries are tested', link: '/get-started/testing' },
      { text: 'HTML reports', link: '/abap-html/' },
      { text: 'Reusable text blocks', link: '/abap-textblocks/' },
      { text: 'Template selection', link: '/abap-templates/' },
      { text: 'Installation and data flow', link: '/get-started/business' },
      { text: 'Quick start in German', link: '/get-started/de' },
      { text: 'Order documents', link: '/abap-business-documents/' },
      { text: 'Brand profiles', link: '/abap-branding/' },
      { text: 'Document checks', link: '/abap-document-checks/' },
      { text: 'Document allocations', link: '/abap-document-flow/' },
      { text: 'Document layouts', link: '/abap-layout/' },
      { text: 'Output queue', link: '/abap-output/' },
      { text: 'Document archive', link: '/abap-document-archive/' },
      { text: 'SAP data mapping', link: '/abap-sap-integration/' },
      { text: 'Document apps', link: '/get-started/apps' },
      { text: 'License', link: '/get-started/license' },
    ],
  },
  {
    text: 'abap-pdf',
    collapsed: true,
    items: [
      { text: 'Overview', link: '/abap-pdf/' },
      { text: 'A form is a class', link: '/abap-pdf/form-class' },
      { text: 'Printing', link: '/abap-pdf/printing' },
      { text: 'The editor', link: '/abap-pdf/editor' },
      { text: 'Texts', link: '/abap-pdf/texts' },
      { text: 'Tables', link: '/abap-pdf/tables' },
      { text: 'Headers, footers and page numbers', link: '/abap-pdf/headers-footers' },
      { text: 'Images and fonts', link: '/abap-pdf/images-fonts' },
      { text: 'Barcodes', link: '/abap-pdf/barcodes' },
      { text: 'PDF/A and attachments', link: '/abap-pdf/pdfa-attachments' },
      { text: 'ZUGFeRD files', link: '/abap-pdf/zugferd' },
      { text: 'Tagged PDF', link: '/abap-pdf/tagged-pdf' },
      { text: 'Signatures and password protection', link: '/abap-pdf/signatures-passwords' },
      { text: 'Right-to-left languages', link: '/abap-pdf/right-to-left' },
      { text: 'A page of an existing PDF', link: '/abap-pdf/existing-pdf' },
      { text: 'The start from an Adobe form', link: '/abap-pdf/adobe-forms' },
      { text: 'Without a form', link: '/abap-pdf/without-form' },
    ],
  },
  {
    text: 'abap-einvoice',
    collapsed: true,
    items: [
      { text: 'Overview', link: '/abap-einvoice/' },
      { text: 'The invoice as data', link: '/abap-einvoice/model' },
      { text: 'Creating', link: '/abap-einvoice/creating' },
      { text: 'Reading', link: '/abap-einvoice/reading' },
      { text: 'Validating', link: '/abap-einvoice/validating' },
      { text: 'What is not supported', link: '/abap-einvoice/not-supported' },
    ],
  },
  {
    text: 'abap-docx',
    collapsed: true,
    items: [
      { text: 'Overview', link: '/abap-docx/' },
      { text: 'Filling a template', link: '/abap-docx/filling' },
      { text: 'Repeats and conditions', link: '/abap-docx/repeats-conditions' },
      { text: 'Images in a template', link: '/abap-docx/images' },
      { text: 'Writing a template in Word', link: '/abap-docx/writing-templates' },
      { text: 'Creating a document without a template', link: '/abap-docx/without-template' },
      { text: 'Reading a document', link: '/abap-docx/reading' },
      { text: 'What is not supported', link: '/abap-docx/not-supported' },
    ],
  },
  {
    text: 'abap-label',
    collapsed: true,
    items: [
      { text: 'Overview', link: '/abap-label/' },
      { text: 'Building a label', link: '/abap-label/building' },
      { text: 'Fonts and text blocks', link: '/abap-label/fonts' },
      { text: 'Barcodes', link: '/abap-label/barcodes' },
      { text: 'Images', link: '/abap-label/images' },
      { text: 'Templates', link: '/abap-label/templates' },
      { text: 'The preview', link: '/abap-label/preview' },
      { text: 'What is not supported', link: '/abap-label/not-supported' },
    ],
  },
  {
    text: 'abap-chart',
    collapsed: true,
    items: [
      { text: 'Overview', link: '/abap-chart/' },
      { text: 'The data', link: '/abap-chart/data' },
      { text: 'Bar charts', link: '/abap-chart/bar-charts' },
      { text: 'Line and pie charts', link: '/abap-chart/line-pie-charts' },
      { text: 'Area, donut and scatter charts', link: '/abap-chart/area-donut-scatter' },
      { text: 'Titles, axes, legend and number formats', link: '/abap-chart/titles-axes' },
      { text: 'Colors', link: '/abap-chart/colors' },
      { text: 'A chart in a PDF', link: '/abap-chart/chart-in-pdf' },
      { text: 'What is not supported', link: '/abap-chart/not-supported' },
    ],
  },
  {
    text: 'Samples',
    collapsed: true,
    items: [
      { text: 'Samples', link: '/samples/' },
    ],
  },
  {
    text: 'Reference',
    collapsed: true,
    items: [
      { text: 'Reference', link: '/reference/' },
      ...reference,
    ],
  },
];
