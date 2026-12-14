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

`/phi` and `/epsilon` are rewritten to `\varphi` and `\varepsilon` before they reach
KaTeX, so the slash forms draw the shapes the words usually mean: the loopy phi and the
plain epsilon. Writing `\phi` or `\epsilon` still asks for TeX's own stroked forms - the
aliases apply to the slash spelling only, the same way `/` is rewritten to `\` everywhere
else.

The draft is kept in `localStorage`, so a formula survives a reload, a closed tab and a
restart. Nothing leaves the browser: there is no backend, no account and no network call
apart from the KaTeX bundle.

`\` still works exactly as before. `/` is an alternative, not a replacement.