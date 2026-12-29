# Images and fonts

After this page you can put a PNG, a JPEG or an SVG logo on a form, choose one of the standard fonts, print Polish, Czech or Romanian with the font built into the library, and Greek or Cyrillic with a TrueType font of your own.

## An image

An element of the type `IMAGE` takes the bytes of a PNG or JPEG file, or of an SVG file, in `image` - an image that belongs to the form, such as a logo. `w` is its width in millimeters; the height follows from the proportions of the image.

<!-- picture: img/images.png from lv_pdf crop dpi 90 -->
```abap
" an 8 x 8 pixel PNG file: diagonal stripes in blue and yellow
DATA lv_png TYPE xstring.
lv_png = `89504E470D0A1A0A0000000D49484452000000080000000808020000004B6D29DC000000244944`
      && `415478DA63908F5F01449FB6B30211329B01AB2890C18055142A81D534063AD8010069555A81D9`
      && `730F920000000049454E44AE426082`.

DATA(lv_svg) = cl_abap_codepage=>convert_to(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40">`
 && `<circle cx="20" cy="20" r="16" fill="#1f5fa8"/>`
 && `<path d="M12 28 L20 10 L28 28 Z" fill="#ffffff"/>`
 && `<text x="44" y="27" font-size="18" font-weight="bold" fill="#1f5fa8">ACME</text>`
 && `</svg>` ).

DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-t_element = VALUE #(
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-image fixed = abap_true x = 20  y = 20 w = 60 image = lv_svg )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-image fixed = abap_true x = 100 y = 20 w = 20 image = lv_png ) ).
DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>render( ls_form ).
```

![The SVG logo - a blue circle with a white triangle and the word ACME in bold blue - and beside it the PNG of 8 by 8 pixels, 20 mm wide, in blue and yellow stripes](./img/images.png)

The PNG is 8 by 8 pixels and printed 20 mm wide, so every pixel is a square of 2.5 mm. The SVG logo is drawn as the shapes it is made of and stays sharp at every size.

- **Fixed** (`fixed = abap_true`): at `x`, `y` on the first page, or on every page with `every_page`.
- **In the flow**: at the left margin, where the flow is; what follows starts below it. An image is not moved to the next page.
- `w` and `h`: with one of them the other follows from the proportions; without both a pixel of a PNG or JPEG is one point, a unit of an SVG picture 1/96 inch.
- **From the data**: `source` names a component of the data of the type `xstring` (or `x` of a fixed length) - a picture of the material, a signature. Printed without data, such an element shows nothing.
- **Tagged**: `alt` says what the image shows - see [Tagged PDF](./tagged-pdf).

A form element tells the formats apart by their bytes: a text with an `svg` element is drawn as SVG, everything else is read as PNG or JPEG.

## PNG and JPEG

| Format | What happens |
| --- | --- |
| JPEG | Goes into the file as it is. Gray, RGB and CMYK (inverted, as Adobe applications store it); a CMYK image in a [PDF/A form](./pdfa-attachments) raises |
| PNG without alpha | Its compressed pixels go into the file as they are. Gray, RGB and palette images, a single transparent color of the `tRNS` chunk too |
| Palette PNG with several transparent colors or a half-transparent one | Its transparency becomes a mask of its own - plain ABAP over every pixel |
| PNG with alpha | Unpacked, split into color and transparency and packed again - plain ABAP over every pixel |
| Interlaced PNG | Its seven passes are put together into rows and packed again - plain ABAP too |

Without a form, `image( )` of [`zabapdoc_cl_adoc_pdf`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf) reads a file once, and `image( )` of a page places it as often as needed - the file holds it once.

Keep a PNG with an alpha channel at the size it is printed in: every pixel of it is handled in ABAP. The library states these figures, measured in the transpiled runtime on Node.js, not on an ABAP system: a JPEG of 1.8 MB in 0.15 s, a PNG of 400 x 300 pixels with alpha in 0.5 s.

A file that is neither PNG nor JPEG raises `zabapdoc_cx_adoc_pdf_error`, and so does a PNG of a color type the library does not read or a damaged file.

## SVG

An SVG picture is drawn as the lines, curves and fillings it consists of - not as pixels - by [`zabapdoc_cl_adoc_pdf_svg`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_svg). The text is read with string handling of the class itself; no XML library is needed.

| Drawn | Not drawn |
| --- | --- |
| `path` with every command, relative ones too; arcs and quadratic curves | Gradients and patterns - the shape is left out, not filled black |
| `rect` (rounded too), `circle`, `ellipse`, `line`, `polyline`, `polygon` | Clip paths, masks, filters |
| `text` and `tspan` in Helvetica and its cuts, with `text-anchor`, turned by a `transform` too | `image`, `use`, style sheets |
| `fill`, `stroke`, `stroke-width`, `opacity`, `fill-opacity`, `stroke-opacity` - as attributes or in `style`, on the `svg` element too | |
| `stroke-dasharray`, `stroke-linecap`, `stroke-linejoin`, `stroke-miterlimit`, `fill-rule` | |
| Colors as names, `#rgb`, `#rrggbb`, `rgb( )`, `currentColor`; lengths with a unit or in percent | |
| `transform`: `matrix`, `translate`, `scale`, `rotate`, `skewX`, `skewY` | |

`defs`, `symbol`, `metadata` and an element with `display="none"` are passed over. `skipped( )` of a picture lists what it has of the elements that are not drawn:

```abap
DATA(lo_svg) = zabapdoc_cl_adoc_pdf_svg=>create(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10">`
 && `<defs><linearGradient id="g"/></defs><rect width="10" height="10" fill="url(#g)"/></svg>` ).
DATA(lt_skipped) = lo_svg->skipped( ).
```

In a [PDF/A form](./pdfa-attachments) the texts of an SVG picture are written in the form's `fallback_font`.

## The standard fonts

Every PDF viewer has twelve fonts of its own: nothing is embedded, the file only names them. An element's `font` is one of them; without it a form writes Helvetica.

| Family | Upright | Bold | Italic | Bold italic |
| --- | --- | --- | --- | --- |
| Helvetica | `Helvetica` | `Helvetica-Bold` | `Helvetica-Oblique` | `Helvetica-BoldOblique` |
| Times | `Times-Roman` | `Times-Bold` | `Times-Italic` | `Times-BoldItalic` |
| Courier | `Courier` | `Courier-Bold` | `Courier-Oblique` | `Courier-BoldOblique` |

The text is written in WinAnsiEncoding (Windows-1252): the Western European languages and the euro sign. A character outside it - `ł`, `Ω`, `Ж` - is a question mark, unless the form has a fallback font. A tab is written as a blank, a character without a width such as the zero-width space not at all. The widths are those of the Adobe font metrics files of these fonts, which the layout measures and wraps text with.

## Characters the standard fonts do not have

`fallback_font` of a form takes the bytes of a TrueType file (`.ttf`). Every character that WinAnsiEncoding does not have is then written in that font; everything else stays in the standard font. For the Latin languages of Europe the library brings a font of its own, `zabapdoc_cl_adoc_pdf_font_emb=>regular( )`:

<!-- picture: img/offer-pl.png from lv_pdf crop dpi 90 -->
```abap
DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-fallback_font = zabapdoc_cl_adoc_pdf_font_emb=>regular( ).
ls_form-t_element = VALUE #(
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text font = `Helvetica-Bold` size = 14
    text = `Oferta dla Example Sp. z o.o.` )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text
    text = `Dostawa: Łódź, ulica Przykładowa 1 - cena w złotych` )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text
    text = `Nabídka pro Příklad s.r.o., Brno - Oferta pentru Exemplu SRL, Timișoara` ) ).
DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>render( ls_form ).
```

![Three lines: "Oferta dla Example Sp. z o.o." in bold, a Polish line with Ł, ó, ź and ł, and a line of Czech and Romanian with ř, í and ș - every letter drawn, none a question mark](./img/offer-pl.png)

- The fallback font serves every standard font of the form. It has one cut: a bold Helvetica word with a Polish letter in it switches to the upright fallback font for that letter.
- A character the fallback font has no glyph for is its missing glyph (often a box).
- Greek, Cyrillic and every other script need a font file of your own - see [The built-in font](#the-built-in-font) for what it has. Where the file comes from is up to you: a MIME object, a table, a file the user uploads. Mind the license of the font - embedding is distribution. A font with a license that allows embedding, such as the full DejaVu Sans or Noto Sans, covers Latin, Greek and Cyrillic.
- Hebrew and Arabic need more than a font - see [Right-to-left languages](./right-to-left).

## The built-in font

[`zabapdoc_cl_adoc_pdf_font_emb`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_font_emb) holds DejaVu Sans 2.37 and DejaVu Sans Bold, cut down to the characters of the Latin languages of Europe and of an invoice. It returns the bytes of a `.ttf` file - the same bytes a font file of your own would give, so it goes wherever a font file goes. A program that reads no file can still embed its font: for [PDF/A](./pdfa-attachments), a [tagged PDF](./tagged-pdf), a job in the background.

| Method | Returns |
| --- | --- |
| `regular( )` | DejaVu Sans, 31,436 bytes |
| `bold( )` | DejaVu Sans Bold, 31,956 bytes |

The constants `c_regular` and `c_bold` are the PostScript names of the two fonts, `DejaVuSans` and `DejaVuSans-Bold`. The bytes are decoded from base64 once per session.

In a form it is the `fallback_font` - as above, or as the one font of a [PDF/A form](./pdfa-attachments#a-form-as-pdf-a-3b). A form has one fallback font, so a form uses `regular( )`; `bold( )` is for a document of your own, through `font_ttf( )`:

<!-- picture: img/built-in-font.png from lv_pdf crop dpi 90 -->
```abap
DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( unit = `mm` ).
DATA(lo_regular) = lo_pdf->font_ttf( zabapdoc_cl_adoc_pdf_font_emb=>regular( ) ).
DATA(lo_bold) = lo_pdf->font_ttf( zabapdoc_cl_adoc_pdf_font_emb=>bold( ) ).
DATA(lo_page) = lo_pdf->add_page( ).
lo_page->set_font( font = lo_bold
                   size = 16 ).
lo_page->text( x   = 20
               y   = 25
               val = `Invoice 90004711 - ACME GmbH` ).
lo_page->set_font( font = lo_regular
                   size = 11 ).
lo_page->text( x   = 20
               y   = 35
               val = `Crème brûlée à Málaga: 1 234,56 € – “señor” – Ålesund, Õ, þ` ).
lo_page->text( x   = 20
               y   = 42
               val = `Zażółć gęślą jaźń • Příliš žluťoučký kůň • Árvíztűrő • Ţară şi țară` ).
DATA(lv_pdf) = lo_pdf->render( ).
```

![A heading "Invoice 90004711 - ACME GmbH" in bold, a line with accented letters of Western Europe, the euro sign, a dash and curly quotes, and a line of Polish, Czech, Hungarian and Romanian letters with bullets between them](./img/built-in-font.png)

### The characters it has

Both fonts have the same 353 characters - the unit tests check a glyph for every one of them in both fonts:

| Characters | Code points |
| --- | --- |
| Basic Latin | U+0020 to U+007E |
| Latin-1: the letters of Western Europe, the no-break space, `§`, `°`, `×` and the other signs | U+00A0 to U+00FF |
| Latin Extended-A: Polish, Czech, Slovak, Hungarian, Slovenian, Croatian, Latvian, Lithuanian, Maltese, Turkish and others | U+0100 to U+017F |
| `ƒ` | U+0192 |
| The Romanian letters with a comma below: `Ș`, `ș`, `Ț`, `ț` | U+0218 to U+021B |
| The accents `ˆ ˇ ˘ ˙ ˚ ˛ ˜ ˝` | U+02C6, U+02C7, U+02D8 to U+02DD |
| The thin space, the non-breaking hyphen, the en and the em dash | U+2009, U+2011, U+2013, U+2014 |
| The quotation marks `‘ ’ ‚ “ ” „ ‹ ›` | U+2018 to U+201A, U+201C to U+201E, U+2039, U+203A |
| `† ‡ •`, the ellipsis `…`, the narrow no-break space, the per mille sign `‰` | U+2020 to U+2022, U+2026, U+202F, U+2030 |
| The euro sign `€`, `™`, the minus sign `−` | U+20AC, U+2122, U+2212 |

That is every character of WinAnsiEncoding, so a text the standard fonts print, the built-in font prints too. A character outside the list is the missing glyph; under PDF/A `render( )` raises for it. DejaVu Sans is wider than Helvetica: a form that switches to it needs more room per line.

The font is checked by the library's unit tests and its workflow: a PDF/A-3b file with both fonts, its text read back through the maps of the fonts - umlauts, ß, é, €, Polish, Czech, Hungarian, Romanian, Latvian, Maltese, quotes, dash, bullet, ellipsis; veraPDF finds that file compliant, and poppler's `pdftotext` reads the same lines. See [What is checked](./pdfa-attachments#what-is-checked-and-by-what).

### Its license

DejaVu Sans is under the Bitstream Vera license and, for the glyphs taken from the Arev fonts, the Arev license; the changes of DejaVu are in the public domain. The library's [`LICENSES-THIRD-PARTY.txt`](https://github.com/abap-documents/abap-pdf/blob/55006954731cd3a65f051d97400086414ffd9eef/LICENSES-THIRD-PARTY.txt) has both texts and says what was changed:

- the fonts are cut down to these characters, without hinting and without the OpenType layout tables;
- they keep their name: the license asks a changed font to be renamed only when its name contains "Bitstream" or "Vera" (or, for Arev, "Tavmjong Bah" or "Arev"), and "DejaVu Sans" contains none of these;
- every name record of the original is kept in the font - the copyright, trademark and license records among them. A PDF that embeds the font carries a subset of it with those records as well.

The license lets the fonts be used, copied, changed and distributed, and sold as part of a larger software package - not a copy of the font by itself. The notices travel with the font in every PDF that embeds it.

## Embedded fonts

Without a form, [`zabapdoc_cl_adoc_pdf`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf) embeds a font with `font_ttf( )` and uses it like a standard font - the built-in one, as above, or a file of your own for a script the built-in font does not have:

```abap
CLASS zcl_font_sample DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    CLASS-METHODS render
      IMPORTING
        font          TYPE xstring
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_font_sample IMPLEMENTATION.
  METHOD render.
    DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( unit = `mm` ).
    DATA(lo_page) = lo_pdf->add_page( ).
    lo_page->set_font( font = lo_pdf->font_ttf( font )
                       size = 12 ).
    lo_page->text( x   = 20
                   y   = 30
                   val = `Καλημέρα - Добрый день - Dzień dobry` ).
    " every character no font had, each once - empty here when the font has them all
    DATA(lt_missing) = lo_pdf->missing_chars( ).
    result = lo_pdf->render( ).
  ENDMETHOD.
ENDCLASS.
```

| Method of `zabapdoc_cl_adoc_pdf` | Does |
| --- | --- |
| `font( name )` | A standard font, by the names of the table above |
| `font_ttf( content subset index )` | A TrueType or OpenType font, embedded |
| `set_fallback_font( val )` | The font every standard font of the document writes the characters with that WinAnsiEncoding does not have - also of standard fonts asked for later |
| `missing_chars( )` | The characters written so far that no font had: a question mark of a standard font, the missing glyph of an embedded one |

### What is embedded

An embedded font writes any script the file has glyphs for. The text is written as glyph numbers (Identity-H), and a ToUnicode map lets a viewer copy and search it.

| File | Embedded |
| --- | --- |
| TrueType (`.ttf`) | **A subset**: only the glyphs the document uses, and the parts of composite glyphs among them. The glyph numbers stay; tables a viewer does not read (GSUB, GPOS, kern, ...) are left out. `subset = abap_false` embeds the whole file |
| OpenType with PostScript outlines (`.otf`, CFF) | **The whole file**, not subset. The file header still says PDF 1.4 although such a font is PDF 1.6 - the common viewers do not mind, PDF/A would |
| Collection (`.ttc`) | One font of it, the first or the one of `index` (from 0), as a TrueType file of its own |

The subsetting was checked outside the unit tests with fontTools and poppler; OpenType and collections with poppler. A unit test can only read a subset back with the library's own class.

### What an embedded font does not do

The library places one glyph after the other. It does not do what a shaping engine does:

- no ligatures, no kerning;
- no marks positioned by the font;
- Arabic letters are joined only through the presentation forms of Unicode, not through the font's OpenType tables - see [Right-to-left languages](./right-to-left).

Bold and italic markup in a text needs a cut of its own; an embedded font without one stays upright.
