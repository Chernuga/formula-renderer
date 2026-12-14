# Formula renderer

A math renderer that accepts `/` wherever TeX expects `\`.

```
/(x^2 + y^2 = r^2/)          inline        ->  \(x^2 + y^2 = r^2\)

/[
x = /frac{-b \pm /sqrt{b^2 - 4ac}}{2a}
]/                           display       ->  \[ ... \]

$5 and $10                    plain text    ->  left alone
```

Everything is rendered with KaTeX, and the page is markdown-aware - headings, lists,
code fences, tables and blockquotes all work around the formulas.

Greek letters are set upright in the page font, the way the original page drew them, instead of
KaTeX's slanted math face - including the variants (\\varphi, \\varepsilon, \\vartheta,
\\varrho, \\varsigma, \\varkappa).

The draft is kept in `localStorage`, so a formula survives a reload, a closed tab and a
restart. Nothing leaves the browser: there is no backend, no account and no network call
apart from the KaTeX bundle.

`\` still works exactly as before. `/` is an alternative, not a replacement.