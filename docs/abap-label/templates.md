# Templates

After this page you can build a label once with named fields such as `{customer}` in its texts and barcodes, and fill it with the data of each label you print.

<!-- picture: img/template.svg from lv_svg -->
```abap
" the template: placeholders in the texts and in the data of the barcodes
DATA(lo_template) = zabaputil_cl_util_label=>template( width      = 100
                                                       height     = 50
                                                       resolution = 8 ).
lo_template->box( x = 1 y = 1 width = 98 height = 48 thickness = '0.5' ).
lo_template->text( x = 4 y = 4 height = 6 text = `{customer}` ).
lo_template->text( x = 4 y = 12 height = 4 text = `Order {order}, bin {bin}` ).
lo_template->barcode( type     = zabaputil_cl_util_label=>cs_barcode-gs1_128
                      x        = 4
                      y        = 20
                      height   = 15
                      data     = `(00){sscc}`
                      readable = zabaputil_cl_util_label=>cs_readable-below ).
lo_template->barcode( type = zabaputil_cl_util_label=>cs_barcode-qr
                      x    = 74
                      y    = 20
                      data = `https://example.com/o/{order}` ).

" one label: the template filled with its values
DATA(lo_label) = zabaputil_cl_util_label_tmpl=>fill(
    template = lo_template
    t_value  = VALUE #( ( name = `customer` value = `Example AG` )
                        ( name = `order`    value = `4500012345` )
                        ( name = `bin`      value = `04-12-3` )
                        ( name = `sscc`     value = `34012345000000001` ) ) ).

DATA(lv_zpl) = lo_label->render( ).
DATA(lv_svg) = lo_label->preview( ).
```

![A label of 100 by 50 millimeters in a thin frame: Example AG, the line Order 4500012345, bin 04-12-3, a GS1-128 barcode with its text (00)340123450000000017 below it and a QR code beside it](./img/template.svg)

The filled label is a label like any other; its program has the values where the template had its placeholders:

```text
^XA
^CI28
^PW800
^LL400
^LH0,0
^FO8,8^GB784,384,4,B,0^FS
^FO32,32^A0N,48,48^FDExample AG^FS
^FO32,96^A0N,32,32^FDOrder 4500012345, bin 04-12-3^FS
^FO32,160^A0N,20,20^BY2^BCN,120,Y,N,N,N^FD>;>800340123450000000017^FS
^FO592,160^BQN,2,4^FDMM,B0032https://example.com/o/4500012345^FS
^XZ
```

## The template

`zabaputil_cl_util_label=>template( )` takes the size and resolution as `create( )` does and returns a label that is a template; `is_template( )` tells the one from the other. It is built with the same methods as a label - `text( )`, `text_block( )`, `barcode( )`, `box( )`, `line( )`, `ellipse( )`, `image( )`, `copies( )`.

- A **placeholder** is a name in braces, `{order}`, in the text of `text( )` and `text_block( )` and in the data of `barcode( )`. A text may hold several, and the same name may occur in several elements.
- Everything else of an element - its position, size, font, barcode type - is fixed in the template. An image has no placeholders.
- A brace written twice is the brace itself, an opening one as a closing one. The text below is filled to `Bin {bin}: 04-12-3`:

  ```text
  Bin {{bin}}: {bin}
  ```
- The data of a barcode is not checked when it is added to a template, since it holds placeholders - only its type is. It is checked when the template is filled.
- `render( )` and `preview( )` of a template raise `zabaputil_cx_util_label_error`: fill it first.

## Filling it

`zabaputil_cl_util_label_tmpl=>fill( )` takes the template and the values as name and value pairs, the table type `zabaputil_cl_util_label_tmpl=>ty_t_value`. It returns a new label; the template stays as it is and can be filled again for the next label.

- A name is compared without regard to case: `{SSCC}` and `{sscc}` are filled by the same value.
- A placeholder without a value raises, and so does a `{` that is not closed and a `}` that closes nothing.
- A value that is not needed is ignored.
- The filled label is built element by element with the methods of a label, so it is checked as a label built by hand: data a barcode cannot hold raises here. The unit tests of the library build a label both ways and compare program, preview and model.

`zabaputil_cl_util_label_tmpl=>names( )` returns the names of the placeholders of a template, each once, in upper case and in the order they first occur - for the example `CUSTOMER`, `ORDER`, `BIN`, `SSCC`.

## Filling it from a structure

`zabaputil_cl_util_label_tmpl=>fill_structure( )` takes the values from the components of a flat structure: each component fills the placeholder of its name.

```abap
CLASS zcl_pallet_label DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    TYPES:
      BEGIN OF ty_s_pallet,
        customer TYPE string,
        order    TYPE n LENGTH 10,
        sscc     TYPE c LENGTH 17,
      END OF ty_s_pallet.

    "! The program for the printer of one pallet label
    METHODS print
      IMPORTING
        is_pallet     TYPE ty_s_pallet
      RETURNING
        VALUE(result) TYPE string.

  PRIVATE SECTION.
    DATA mo_template TYPE REF TO zabaputil_cl_util_label.
ENDCLASS.

CLASS zcl_pallet_label IMPLEMENTATION.
  METHOD print.
    " the template is built once and filled for every pallet
    IF mo_template IS NOT BOUND.
      mo_template = zabaputil_cl_util_label=>template( width      = 100
                                                       height     = 30
                                                       resolution = 8 ).
      mo_template->text( x = 4 y = 4 height = 5 text = `{customer} - order {order}` ).
      mo_template->barcode( type     = zabaputil_cl_util_label=>cs_barcode-gs1_128
                            x        = 4
                            y        = 12
                            height   = 12
                            data     = `(00){sscc}`
                            readable = zabaputil_cl_util_label=>cs_readable-below ).
    ENDIF.
    result = zabaputil_cl_util_label_tmpl=>fill_structure( template = mo_template
                                                           data     = is_pallet )->render( ).
  ENDMETHOD.
ENDCLASS.
```

```abap
DATA(lo_pallet_label) = NEW zcl_pallet_label( ).
DATA(lv_zpl) = lo_pallet_label->print( VALUE #( customer = `Example AG`
                                                 order    = `4500012345`
                                                 sscc     = `34012345000000001` ) ).
" send lv_zpl to the printer, then the next pallet
lv_zpl = lo_pallet_label->print( VALUE #( customer = `ACME GmbH`
                                          order    = `4500012346`
                                          sscc     = `34012345000000018` ) ).
```

- A value is written as a string template writes the component: `|{ value }|`. A date is `20261216`, a number has no thousands separator; format a value yourself into a component of type `string` where the label needs another form.
- Components that no placeholder names are ignored; a placeholder that no component fills raises, as with `fill( )`.

Each filled label is one program, from `^XA` to `^XZ`. Several labels in one output, from a table of data, are not part of the library at this version - see [What is not supported](./not-supported).
