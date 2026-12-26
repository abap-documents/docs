# zabapdoc_cl_adoc_pdf_xdp

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `3e91ecf` - source: [zabapdoc_cl_adoc_pdf_xdp.clas.abap](https://github.com/abap-documents/abap-pdf/blob/3e91ecfbf7395b7835b0e93eed42912b9de1423d/src/zabapdoc_cl_adoc_pdf_xdp.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`convert`](#convert) | The form of a template, with what it binds and what was left out. |
| [`to_form`](#to-form) | The form of a template alone |

### convert

*Static method.* The form of a template, with what it binds and what was left out. Raises when the text has no template

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the XDP file as text |
| `context` | importing | `clike` | optional | the context of the form, as abapGit writes it (.sfpf.xml): what the template binds, and where the interface has it |
| `interface` | importing | `clike` | optional | the interface of the form, as abapGit writes it (.sfpi.xml): the types of what the form names |
| `symbols` | importing | `abap_bool` | `abap_false` | the characters of an icon font stay in the texts - a fallback_font of the form that has them prints them; without, they are left out |
| `result` | returning | `ty_s_result` |  |  |

### to_form

*Static method.* The form of a template alone

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the XDP file as text |
| `result` | returning | `zabapdoc_cl_adoc_pdf_form=>ty_s_form` |  |  |

:::

<!-- generated:end -->
