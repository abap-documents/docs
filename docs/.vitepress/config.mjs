import { defineConfig } from 'vitepress';
import { sidebar } from './sidebar.mjs';

export default defineConfig({
  title: 'abap-documents',
  description: 'The documentation of the libraries of abap-documents: PDF forms, e-invoices, Word documents, labels and charts in plain ABAP.',
  lang: 'en-US',
  base: '/docs/',
  cleanUrls: false,
  lastUpdated: false,
  // the Markdown copies of generate:llms are files to download, not pages
  srcExclude: ['public/**'],
  themeConfig: {
    nav: [
      { text: 'Deutsch', link: 'https://abap-documents.github.io/docs/deutsch/inhalt.html' },
      { text: 'Get started', link: '/get-started/' },
      {
        text: 'Libraries',
        items: [
          { text: 'abap-pdf', link: '/abap-pdf/' },
          { text: 'abap-einvoice', link: '/abap-einvoice/' },
          { text: 'abap-docx', link: '/abap-docx/' },
          { text: 'abap-label', link: '/abap-label/' },
          { text: 'abap-html', link: '/abap-html/' },
          { text: 'abap-chart', link: '/abap-chart/' },
        ],
      },
      { text: 'Samples', link: '/samples/' },
      { text: 'Reference', link: '/reference/' },
    ],
    sidebar,
    search: { provider: 'local' },
    outline: [2, 3],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/abap-documents' },
    ],
  },
});
