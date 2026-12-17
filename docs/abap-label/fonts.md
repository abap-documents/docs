# Fonts and text blocks

After this page you can print text in the bitmap fonts built into the printer and wrap a longer text into a block of lines, aligned left, centered, right or justified.

<!-- picture: img/fonts.svg from lv_svg -->
```abap
DATA(lo_label) = zabaputil_cl_util_label=>create( width      = 100
                                                  height     = 55
                                                  resolution = 8 ).

" the bitmap fonts, each asked for at 4 mm: each prints the whole
" multiple of its own size nearest to that
lo_label->text( x = 4 y = 4  height = 4 text = `A Bin 04-12`  font = zabaputil_cl_util_label=>cs_font-a ).
lo_label->text( x = 4 y = 10 height = 4 text = `B Bin 04-12`  font = zabaputil_cl_util_label=>cs_font-b ).
lo_label->text( x = 4 y = 16 height = 4 text = `D Bin 04-12`  font = zabaputil_cl_util_label=>cs_font-d ).
lo_label->text( x = 4 y = 22 height = 4 text = `E 4711`       font = zabaputil_cl_util_label=>cs_font-e ).
lo_label->text( x = 4 y = 28 height = 4 text = `F Bin 04-12`  font = zabaputil_cl_util_label=>cs_font-f ).
lo_label->text( x = 4 y = 34 height = 4 text = `H 4711`       font = zabaputil_cl_util_label=>cs_font-h ).
lo_label->text( x = 4 y = 42 height = '7.5' text = `G XL`     font = zabaputil_cl_util_label=>cs_font-g ).

" a block of 50 mm, four lines at most, justified
lo_label->text_block( x           = 46
                      y           = 4
                      block_width = 50
                      max_lines   = 4
                      height      = 3
                      align       = zabaputil_cl_util_label=>cs_align-justified
                      text        = `Store dry and upright. Do not stack more than two pallets. ` &&
                                    `Return the pallet to ACME GmbH.` ).
" a centered block; a line feed starts a new line
lo_label->text_block( x           = 46
                      y           = 30
                      block_width = 50
                      max_lines   = 3
                      height      = 4
                      align       = zabaputil_cl_util_label=>cs_align-center
                      text        = |Example AG\nMusterstraße 1\n12345 Example City| ).

DATA(lv_zpl) = lo_label->render( ).
DATA(lv_svg) = lo_label->preview( ).
```

![A label of 100 by 55 millimeters: on the left the bitmap fonts A, B, D, E, F and H in a monospaced font of the browser, each at its own size, and G largest at the bottom; on the right a justified block of four lines and a centered block of three address lines](./img/fonts.svg)

## The fonts

`font` of `text( )` and `text_block( )` takes one of the constants `cs_font` of `zabaputil_cl_util_label`. Without it, the text is printed in the scalable font `0`.

| `font` | Font | Character matrix in dots, height x width, at 8 dots per millimeter | At 12 and 24 |
| --- | --- | --- | --- |
| `cs_font-scalable` | The scalable font `0`, the default | Any size from 10 dots on | The same |
| `cs_font-a` | Bitmap font A | 9 x 5 | The same |
| `cs_font-b` | Bitmap font B | 11 x 7 | The same |
| `cs_font-c`, `cs_font-d` | Bitmap fonts C and D, the same font | 18 x 10 | The same |
| `cs_font-e` | Bitmap font E, OCR-B | 28 x 15 | 42 x 20 |
| `cs_font-f` | Bitmap font F | 26 x 13 | The same |
| `cs_font-g` | Bitmap font G | 60 x 40 | The same |
| `cs_font-h` | Bitmap font H, OCR-A | 21 x 13 | 34 x 22 |

Any other font raises `zabaputil_cx_util_label_error`. The library takes the matrices from the programming guide of the printer language.

## The size of a bitmap font

A bitmap font is printed at whole multiples of its character matrix, 1 to 10 times. You still give the size in millimeters; the library takes the multiple nearest to it, rounded half up:

- **The height**: the height asked for in dots, divided by the height of the matrix. Font A asked for at 4 mm is 32 dots at 8 dots per millimeter; 32 / 9 is nearest to 4, so the printer gets 36 dots - 4.5 mm.
- **The width**: without `width`, the same multiple of the width of the matrix - the characters keep their shape. With `width`, its own multiple.
- **Too small or too large**: a size below the matrix prints the matrix once, and no font is printed larger than 10 times its matrix. Font G asked for at 7.5 mm is its matrix of 60 dots once.
- The 10-dot minimum of the scalable font does not apply to the bitmap fonts.

The fonts of the example come out so in the program:

```text
^FO32,32^AAN,36,20^FDA Bin 04-12^FS
^FO32,80^ABN,33,21^FDB Bin 04-12^FS
^FO32,128^ADN,36,20^FDD Bin 04-12^FS
^FO32,176^AEN,28,15^FDE 4711^FS
^FO32,224^AFN,26,13^FDF Bin 04-12^FS
^FO32,272^AHN,42,26^FDH 4711^FS
^FO32,336^AGN,60,40^FDG XL^FS
```

`zabaputil_cl_util_label=>font_dots( )` returns the height and width in dots that the printer gets for a text element at a resolution - the size render and preview both use.

## Text blocks

`text_block( )` writes a text that the printer wraps into lines of a width. It takes the parameters of `text( )` - `x`, `y`, `height`, `text`, `width`, `orientation`, `font`, `reverse` - and these:

| Parameter | Meaning |
| --- | --- |
| `block_width` | The width of the lines, in millimeters; one dot at least |
| `max_lines` | The number of lines at most, 1 to 9999 |
| `align` | One of the constants `cs_align`: `left` (the default), `center`, `right`, `justified` |
| `spacing` | Space added between the lines, in millimeters; a negative value takes space away |

- The printer wraps the words into lines of the width. A text that needs more lines than `max_lines` is printed over the last line - choose `max_lines` and the size so that the text fits.
- A line feed in the text (`\n` in a string template) starts a new line.
- `justified` stretches every line but the last one of the text to the full width; the last line is left aligned.
- A block takes the room of `max_lines` lines, the height of the characters plus the `spacing` each.
- The program gets a field block (`^FB`) behind the font: `^FO368,32^A0N,24,24^FB400,4,0,J,0^FD...^FS` is the first block of the example - 400 dots wide, 4 lines, no spacing, justified.
- A line feed and a backslash have a meaning of their own in the field data of a block: the library writes them as the escapes of the block, in hexadecimal form. The second block of the example becomes `^FH\^FDExample AG\5C&Musterstraße 1\5C&12345 Example City^FS`. Whether every printer turns the hexadecimal values into the escapes before it reads the block is an open question of the library, to be checked on a printer.
- A hanging indent is not supported.

The preview wraps the text with widths of characters that are an approximation, so its lines may break at other words than the printer's - see [The preview](./preview#what-it-does-not-show-exactly).
