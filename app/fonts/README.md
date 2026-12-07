# Fonts in this folder

`newsreader-italic.woff2` is Newsreader Italic (by Production Type, SIL Open
Font License 1.1), taken from the `@fontsource-variable/newsreader` package,
fixed at optical size 72 and weight 500, and cut down to the basic Latin
characters that headings use. That takes it from 147 KB to about 20 KB.

To rebuild it (needs `pip install fonttools brotli`):

```
fonttools varLib.instancer node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2 opsz=72 wght=500 -o /tmp/nr.ttf
pyftsubset /tmp/nr.ttf --unicodes="U+0020-007E,U+00A0,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026" --flavor=woff2 --layout-features='kern,liga,calt' --output-file=app/fonts/newsreader-italic.woff2
```

The other typefaces load straight from their `@fontsource-variable` packages
(see `app/layout.tsx`).
