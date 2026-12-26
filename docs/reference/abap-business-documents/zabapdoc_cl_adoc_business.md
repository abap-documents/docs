# zabapdoc_cl_adoc_business

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-business-documents](/abap-business-documents/) at `fb77981` - source: [zabapdoc_cl_adoc_business.clas.abap](https://github.com/abap-documents/abap-business-documents/blob/fb77981ba3f61624e98a45648e0b409c6789171c/src/zabapdoc_cl_adoc_business.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`price_for`](#price-for) | The highest qualifying volume tier applies to every unit before the percentage reduction. |
| [`remaining`](#remaining) | Subtract posted shipments from the original quantities. |
| [`settle`](#settle) | Apply receipts and credits without converting excess payment to a negative receivable. |
| [`successor`](#successor) | Derive a successor without mutating its predecessor. |
| [`packing_slip`](#packing-slip) | Create a packing slip without prices, reusing the calculated invoice lines. |
| [`print_set`](#print-set) | Assemble a printable bundle of summary and packing slip. |
| [`from_invoice`](#from-invoice) |  |
| [`compose`](#compose) |  |
| [`verify`](#verify) |  |
| [`render`](#render) |  |

### price_for

*Static method.* The highest qualifying volume tier applies to every unit before the percentage reduction.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `quantity` | importing | `zabapdoc_cl_adoc_einv=>ty_quantity` |  |  |
| `tiers` | importing | `ty_tiers` |  |  |
| `discount` | importing | `zabapdoc_cl_adoc_einv=>ty_percent` | `0` |  |
| `price` | returning | `zabapdoc_cl_adoc_einv=>ty_price` |  |  |

### remaining

*Static method.* Subtract posted shipments from the original quantities. Invalid input returns an initial document.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `source` | importing | `ty_document` |  |  |
| `shipped` | importing | `zabapdoc_cl_adoc_einv=>ty_t_line` |  |  |
| `result` | returning | `ty_document` |  |  |

### settle

*Static method.* Apply receipts and credits without converting excess payment to a negative receivable.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `total` | importing | `zabapdoc_cl_adoc_einv=>ty_amount` |  |  |
| `paid` | importing | `zabapdoc_cl_adoc_einv=>ty_amount` |  |  |
| `credited` | importing | `zabapdoc_cl_adoc_einv=>ty_amount` | `0` |  |
| `balance` | returning | `ty_balance` |  |  |

### successor

*Static method.* Derive a successor without mutating its predecessor. Empty result means invalid transition.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `source` | importing | `ty_document` |  |  |
| `kind` | importing | `string` |  |  |
| `number` | importing | `string` |  |  |
| `result` | returning | `ty_document` |  |  |

### packing_slip

*Static method.* Create a packing slip without prices, reusing the calculated invoice lines.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `heading` | importing | `string` | `` `Packing slip` `` |  |
| `result` | returning | `xstring` |  |  |

### print_set

*Static method.* Assemble a printable bundle of summary and packing slip.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `files` | importing | `ty_set` |  |  |
| `stamp` | importing | `string` | optional |  |
| `result` | returning | `xstring` |  |  |

### from_invoice

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `doc` | returning | `ty_document` |  |  |

### compose

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `doc` | importing | `ty_document` |  |  |
| `base` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` | optional |  |
| `brand` | importing | `zabapdoc_cl_adoc_brand=>ty_profile` | optional |  |
| `files` | returning | `ty_set` |  |  |

### verify

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `files` | importing | `ty_set` |  |  |
| `issues` | returning | `zabapdoc_cl_adoc_checks=>ty_issues` |  |  |

### render

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `heading` | importing | `string` | optional |  |
| `brand` | importing | `zabapdoc_cl_adoc_brand=>ty_profile` | optional |  |
| `result` | returning | `ty_set` |  |  |

:::

<!-- generated:end -->
