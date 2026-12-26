# What is not supported

This page lists what abap-chart does not do at the commit this site documents, so you know before you build on it.

## Chart types

The [daily performance report](./index#daily-performance-report) supports one volume series and one rate series, two scales and proportional time intervals. In the generic chart configuration categories remain equally spaced.

- **Values on the marks**, reference lines (a target, an average) and notes.

## Data

- **Generic charts.** In the dedicated trend report, use explicit gap flags. In the generic configuration, an initial value is a zero - a bar is not drawn, a line goes through zero.
- **A pie or a donut draws only the first series**, and no negative value.
- **The category is text**, written as a string template writes the component. A scatter chart turns it back into a number and raises for one that is no number.
- **A scatter chart joins no points**: there is no line through them and no trend line.

## Look

- **No text is turned.** Long category labels are wrapped, shortened or thinned out; the title of the value axis stands above it.
- **No transparency, dashes or gradients**, no rounded bars, no shadows.
- **Fixed sizes of text**: the title and the total in a donut are 16 pixels, everything else 12 (the daily performance report has fixed sizes of its own); the colors of title, labels, axes and grid are fixed (see [Colors](./colors)).
- **The legend stands below the plot**; it can be switched off, not moved.
- **Text widths are those of Helvetica.** Characters outside printable ASCII - other scripts among them - count as wide as a digit unless you pass metrics of your own (see [Text widths](./titles-axes#text-widths)).

## Output

- **SVG only.** There is no PNG or JPEG output; a browser or a PDF draws the SVG.
- **No interaction or animation**: no tooltips, zoom or clicks.
- **No 3D charts.**
- **The PDF itself** is the work of abap-pdf - see [A chart in a PDF](./chart-in-pdf).
- **No setting of the user is read**: decimal and group separators are the ones you give in `format`.
