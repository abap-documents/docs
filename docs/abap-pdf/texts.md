# Texts

After reading this page you can place texts in a form - wrapped, aligned, justified, with bold and colored words - and fill them with values in the user's date and number format.

## A page of texts

```abap
CLASS zcl_payment_reminder DEFINITION PUBLIC FINAL CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES zabapdoc_if_adoc_pdf_data.

    DATA name  TYPE string.
    DATA fkdat TYPE d.
    DATA netwr TYPE p LENGTH 15 DECIMALS 2.
    DATA due   TYPE d.

ENDCLASS.

CLASS zcl_payment_reminder IMPLEMENTATION.

  METHOD zabapdoc_if_adoc_pdf_data~get.

    result = `<form version="1"><FORMAT>A4</FORMAT>` &&
             `<MARGIN_LEFT>20</MARGIN_LEFT><MARGIN_TOP>20</MARGIN_TOP>` &&
             `<MARGIN_RIGHT>20</MARGIN_RIGHT><MARGIN_BOTTOM>20</MARGIN_BOTTOM><T_ELEMENT>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>Payment reminder</TEXT>` &&
             `<FONT>Helvetica-Bold</FONT><SIZE>14</SIZE></item>` &&
             `<item><TYPE>SPACE</TYPE><H>3</H></item>` &&
             `<item><TYPE>TEXT</TYPE><ALIGN>J</ALIGN><TEXT>Dear {NAME}, according to our records ` &&
             `the invoice of {FKDAT:date} over {NETWR:number:2} EUR is still open. We kindly ask you ` &&
             `to check the payment and to transfer the amount to the account given on the invoice. ` &&
             `This line is the last one of the paragraph and stays at the left.</TEXT></item>` &&
             `<item><TYPE>SPACE</TYPE><H>3</H></item>` &&
             `<item><TYPE>TEXT</TYPE><MARKUP>X</MARKUP><TEXT>Please pay &lt;b&gt;by {DUE:date}&lt;/b&gt;. ` &&
             `&lt;i&gt;If you have paid already, please ignore this letter.&lt;/i&gt; ` &&
             `&lt;color=CC0000&gt;Late payments are charged interest.&lt;/color&gt; ` &&
             `&lt;u&gt;Thank you.&lt;/u&gt;</TEXT></item>` &&
             `<item><TYPE>SPACE</TYPE><H>3</H></item>` &&
             `<item><TYPE>TEXT</TYPE><ALIGN>C</ALIGN><TEXT>Centered between the margins</TEXT></item>` &&
             `<item><TYPE>TEXT</TYPE><ALIGN>R</ALIGN><TEXT>At the right margin</TEXT>` &&
             `<FONT>Times-Italic</FONT><SIZE>12</SIZE><COLOR>003366</COLOR></item>` &&
             `<item><TYPE>RECT</TYPE><X>20</X><Y>72</Y><W>80</W><H>14</H><COLOR>BBBBBB</COLOR></item>` &&
             `<item><TYPE>TEXT</TYPE><FIXED>X</FIXED><X>20</X><Y>74</Y><W>80</W><ALIGN>C</ALIGN>` &&
             `<TEXT>A fixed text of 80 mm, centered in its width and wrapped in it</TEXT></item>` &&
             `</T_ELEMENT></form>`.

  ENDMETHOD.

ENDCLASS.
```

<!-- picture: img/texts.png from lv_pdf crop dpi 90 -->
```abap
DATA(lo_form) = NEW zcl_payment_reminder( ).
lo_form->name  = `ACME GmbH`.
lo_form->fkdat = '20261015'.
lo_form->netwr = '1234.50'.
lo_form->due   = '20261231'.

DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print( lo_form ).
```

![A headline, a justified paragraph whose last line stays at the left, a line with bold, italic, red and underlined words, a centered line, a blue italic line at the right margin, and a framed box with a centered text of two lines](./img/texts.png)

The dates and the amount are in the format of the user who prints - in the picture, that of the runtime the example ran in (see [Placeholders](#placeholders)).

## Texts in the flow

A text element without `FIXED` is in the flow: it starts below the element before it, wraps at the margins and goes on on the next page when this one is full. `W` and `X` play no part.

- A line break in the text (`&#10;` in the form's text) starts a new paragraph.
- A line breaks at a blank; a word wider than a whole line is cut where the line ends.
- `SPACE_BEFORE` and `SPACE_AFTER` of the form add space in mm before and after every paragraph in the flow - also between the paragraphs of one text.
- `KEEP_LINES` of the form is the fewest lines of a paragraph left at the bottom of a page or taken to the next one (widows and orphans); 0 or 1 for any.
- A `SPACE` element is empty space of its height `H`, a `LINE` element in the flow a rule from margin to margin.

## Texts at a fixed position

A text with `FIXED` stands at `X`, `Y`: `Y` is the top of its first line. With a width `W` it wraps in it; with `W` = 0 it does not wrap at all. It is on the first page, or with `EVERY_PAGE` on every page, and does not move the flow.

`LEADING` is the distance of its lines as a multiple of the font size - 1.25 when 0.

In an [absolute form](./form-class#flow-fixed-and-absolute) every text is placed so; one with a height `H` whose lines need more grows and pushes what stands below it, and its lines go on at the top of the next page. A text without a height never pushes.

## Font, size and color

| Component | Holds |
| --- | --- |
| `FONT` | `Helvetica`, `Times-Roman` or `Courier`, plain or with `-Bold`, `-Oblique` (Times: `-Italic`), `-BoldOblique` (Times: `-BoldItalic`); `Helvetica` when empty |
| `SIZE` | Points; 10 when 0 |
| `COLOR` | `RRGGBB`; black when empty |

The standard fonts have the characters of Western European languages. For others - Polish, Greek, Cyrillic - the form needs a TrueType font; see [Images and fonts](./images-fonts).

## Alignment

| `ALIGN` | In the flow | At a fixed position with `W` | At a fixed position without `W` |
| --- | --- | --- | --- |
| `L` or empty | At the left margin | At the left of the box | `X` is where it starts |
| `C` | Centered between the margins | Centered in the box | `X` is its middle |
| `R` | At the right margin | At the right of the box | `X` is where it ends |
| `J` | Justified between the margins | Justified in the box | - |

Justified, the words of every line are spread to the width; the last line of a paragraph stays at the left.

## Markup

With `MARKUP` = `X` a text may have bold, italic, underlined and colored words:

| Markup | Prints |
| --- | --- |
| `<b>...</b>` | Bold |
| `<i>...</i>` | Italic |
| `<u>...</u>` | Underlined |
| `<color=CC0000>...</color>` | In that color, `RRGGBB` |

They nest as they are opened. A `<` that opens none of them is printed as it is. Bold and italic are the cuts of the element's font (`Helvetica-Bold` of `Helvetica`); a TrueType font without cuts of its own stays upright.

In the text of a form, the brackets are written as `&lt;` and `&gt;`, as in the example. The values of the placeholders are put into the text before the markup is read, so a value with `<b>` in it opens a bold run.

## Placeholders

A text names a component of the data in braces. The name is not case-sensitive, and a component of a structure follows a hyphen or a dot:

| In the text | Prints |
| --- | --- |
| `{NAME}` | The attribute `NAME` |
| `{ADDRESS-CITY}` or `{address.city}` | The component `CITY` of the structure `ADDRESS` |
| `{NONE}` | `{NONE}` - a name the data does not have stays as it is written |

To print a text in braces that is no placeholder, `{x}`, put the character U+2060 (word joiner, it has no width) behind the `{`.

Without a format a value is printed as a string template writes it: a date as `20261015`, a packed number with all its decimals.

### Formats

After a colon a placeholder says how its value is shown - in the date, time and number format of the user who prints:

| Placeholder | Prints |
| --- | --- |
| `{FKDAT:date}` | The date in the user's format; also a text of eight digits |
| `{UZEIT:time}` | The time in the user's format; also a text of six digits |
| `{RATE:number}` | The number with the user's separators and the decimals it needs - `12.50` is `12.5` |
| `{RATE:number:2}` | The same with two decimals |
| `{NETWR:amount:WAERS}` | The amount with the decimals of the currency in the component `WAERS`, and the currency behind it |
| `{NETWR:amount:EUR}` | The same with the currency as it is written |
| `{MENGE:quantity:MEINS}` | The quantity with the decimals of the unit in the component `MEINS`, and the unit behind it |
| `{MENGE:quantity:PC}` | The same with the unit as it is written |
| `{STATUS:choice:A=Open;B=Closed}` | The text for the value: `Open` for `A`, `Closed` for `B` |

A placeholder with a format the library does not know - or a date that is none - stays as it is written. The format is the user's, not the language's: a form printed in French by a user with an English date format writes English dates.

`amount` and `quantity` read the decimals of the currency or the unit from the system (tables TCURX and T006, or their CDS views on ABAP Cloud); an amount is converted from the two decimals it is kept with to those of its currency. Where the system cannot be asked, as in the transpiled runtime, the decimals of a currency come from a list in the library, and a quantity keeps the decimals its value has.

The values of a table are not formatted: a cell is written as a string template writes it. Format dates and amounts into text components of the rows first - see [Tables](./tables).

### Which placeholders a text has

`zabapdoc_cl_adoc_pdf_form=>placeholders( )` returns the names a text puts in braces, in upper case and without their format; `resolve( )` replaces them as a print does:

```abap
TYPES:
  BEGIN OF ty_s_data,
    name TYPE string,
  END OF ty_s_data.

DATA(lt_name) = zabapdoc_cl_adoc_pdf_form=>placeholders( `Dear {name}, your order of {BSTDK:date}` ).
" NAME, BSTDK
DATA(lv_text) = zabapdoc_cl_adoc_pdf_form=>resolve( val  = `Dear {NAME}`
                                                     data = VALUE ty_s_data( name = `ACME GmbH` ) ).
" Dear ACME GmbH
```

To find the placeholders of a whole form that its data does not have, use `check( )` - see [A form is a class](./form-class#checking-a-form-against-its-data).
