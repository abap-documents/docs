# zabapdoc_cl_adoc_business

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-business-documents](/abap-business-documents/) at `e193a54` - source: [zabapdoc_cl_adoc_business.clas.abap](https://github.com/abap-documents/abap-business-documents/blob/e193a54891c73791f62e4762e05d0add972de5e9/src/zabapdoc_cl_adoc_business.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`price_for`](#price-for) | The highest qualifying volume tier applies to every unit before the percentage reduction. |
| [`remaining`](#remaining) | Subtract posted shipments from the original quantities. |
| [`settle`](#settle) | Apply receipts and credits without converting excess payment to a negative receivable. |
| [`successor`](#successor) | Derive a successor without mutating its predecessor. |
| [`packing_slip`](#packing-slip) | Create a packing slip without prices, reusing the calculated invoice lines. |
| [`print_set`](#print-set) | Assemble a printable bundle of summary and packing slip. |
| [`from_invoice`](#from-invoice) | Project the shared fields of an invoice. |
| [`compose`](#compose) | Create the files of a document by its kind. |
| [`verify`](#verify) | Read the XML of a set back and compare it with the invoice of the set. |
| [`render`](#render) | Recalculate an invoice and create all files. |

### price_for

*Static method.* The highest qualifying volume tier applies to every unit before the percentage reduction. A negative quantity or price anywhere in the schedule returns 0.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `quantity` | importing | `zabapdoc_cl_adoc_einv=>ty_quantity` |  |  |
| `tiers` | importing | `ty_tiers` |  |  |
| `discount` | importing | `zabapdoc_cl_adoc_einv=>ty_percent` | `0` |  |
| `price` | returning | `zabapdoc_cl_adoc_einv=>ty_price` |  |  |

### remaining

*Static method.* Subtract posted shipments from the original quantities. Invalid input returns an initial document. Allowances, charges, paid amount and rounding keep the share of what is left.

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

*Static method.* Project the shared fields of an invoice. The type code of a credit note gives the kind CREDIT.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `doc` | returning | `ty_document` |  |  |

### compose

*Static method.* Create the files of a document by its kind. An unknown kind returns an initial set.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `doc` | importing | `ty_document` |  |  |
| `base` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` | optional |  |
| `brand` | importing | `zabapdoc_cl_adoc_brand=>ty_profile` | optional |  |
| `files` | returning | `ty_set` |  |  |

### verify

*Static method.* Read the XML of a set back and compare it with the invoice of the set.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `files` | importing | `ty_set` |  |  |
| `issues` | returning | `zabapdoc_cl_adoc_checks=>ty_issues` |  |  |

### render

*Static method.* Recalculate an invoice and create all files. A heading other than Invoice or Credit note creates no XML.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `invoice` | importing | `zabapdoc_cl_adoc_einv=>ty_s_invoice` |  |  |
| `heading` | importing | `string` | optional |  |
| `brand` | importing | `zabapdoc_cl_adoc_brand=>ty_profile` | optional |  |
| `result` | returning | `ty_set` |  |  |

:::

<!-- generated:end -->
