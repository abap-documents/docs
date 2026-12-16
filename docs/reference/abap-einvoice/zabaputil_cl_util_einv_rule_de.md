# zabaputil_cl_util_einv_rule_de

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `5019fbd` - source: [zabaputil_cl_util_einv_rule_de.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/5019fbd9b2b062fdf9cada01e8c08b425055d568/src/zabaputil_cl_util_einv_rule_de.clas.abap)

&lt;p class="shorttext synchronized"&gt;einvoice - the rules of XRechnung&lt;/p&gt; The rules XRechnung 3.0 adds to EN 16931: BR-DE-*, the rules of Peppol it takes over (PEPPOL-EN16931-R*) and BR-DE-TMP-32. Checked on the model, as errors or as warnings as XRechnung grades them. One method per rule, named after it; code and texts are this repository's own. Rules that only the XML can break, and the rules of the extension and of the CVD of XRechnung, are not here - AGENTS.md lists them.

## Methods

| Method | |
| --- | --- |
| [`check`](#check) | The rules of XRechnung the invoice breaks |

### check

*Static method.* The rules of XRechnung the invoice breaks

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabaputil_cl_util_einv=>ty_s_invoice` |  | the invoice |
| `result` | returning | `zabaputil_cl_util_einv=>ty_t_finding` |  | one finding per rule and place, an error or a warning |

:::

<!-- generated:end -->
