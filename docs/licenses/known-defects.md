# svgl-logos — known upstream defects

These are defects **in the svgl library as published**, not damage introduced
by this packaging. Every file here is byte-identical to
`pheralb/svgl` `static/library/`. Nothing was edited, optimised, or "fixed" —
inventing missing clipPath/gradient geometry would mean guessing at artwork.

Everything below was **verified**, not assumed.

## How this was verified

All 1,128 files were rendered in a real **Chromium 159** instance
(Playwright, headless) at 128×128 with a transparent backdrop, then the
alpha channel was counted to detect anything that painted nothing.

```
files tested       : 1128
rendered visible   : 1127
rendered blank     : 1     (663-leedlime.svg)
```

## 1. One file does not scale — `663-leedlime.svg`

**Confirmed broken for icon use.** The root `<svg>` has `width="1080"
height="1080"` but **no `viewBox`**, so it will not scale to a CSS size.

Verified in Chromium:

| Rendered at | Opaque pixels |
|---|---|
| Forced to 128×128 | **0** — invisible |
| Natural 1080×1080 | 16,262 — fine |

The artwork is intact; it is the missing `viewBox` that stops it scaling.
To use it, add `viewBox="0 0 1080 1080"` to the root element. I did not do
that for you, because it changes upstream bytes — tell me if you want a
patched copy alongside the original.

## 2. Seven files have dangling internal references

Each references an `id` that is not defined anywhere in the file — almost
certainly a `<defs>` block dropped by an SVG optimiser upstream.

| File | Missing `id` |
|---|---|
| `026-paypal.svg` | `a` (a `clip-path`) |
| `287-volta-dark.svg` | `clip0_17_17` |
| `287-volta-light.svg` | `clip0_17_17` |
| `368-reddit.svg` | 7 × `SVGID_…` (Adobe Illustrator export) |
| `411-alacritty.svg` | `linearGradient10962` (a gradient) |
| `597-openrouter-dark.svg` | `clip0_205_3` |
| `597-openrouter-light.svg` | `clip0_205_3` |

**These all still render in Chromium** — verified, all painted visible
pixels. Browsers are lenient about invalid paint and clip references.

The risk is portability, not browser display: SVG 1.1 says an element whose
`clip-path` points at a non-existent `clipPath` must not be rendered, and
stricter tools (Illustrator, Inkscape, resvg, some Figma import paths,
optimisers) follow that more closely than Chromium does. So expect these
seven to look different outside a browser. Re-export from the brand's own
press kit if you need them pixel-exact.

## 3. Two files have no `viewBox` on the root element

| File | Notes |
|---|---|
| `653-opencode-dark.svg` | Root has no `viewBox`, but wraps a nested `<svg viewBox="0 0 512 512">`. Renders correctly in Chromium. Structurally unusual — flatten it if you inline it. |
| `663-leedlime.svg` | See section 1 — this one actually fails. |

## 4. `403-svgl.svg` contains a nested `<svg>`

Renders correctly in Chromium. Flagged only because nested `<svg>` elements
surprise some icon pipelines (SVGR, sprite generators).

## Things that look broken but are not

Worth recording, because they produced false positives during testing:

- **`597-openrouter-dark.svg` looks blank on a white page.** It is not broken —
  it is `fill="#ffff" stroke="#ffff"`, a white mark intended for dark
  backgrounds. 5,880 opaque pixels confirmed in Chromium.
- **`gimp.svg` and `rsbuild.svg` both define `id="w"`.** That collided with my
  first test harness and looked like a render failure. Both render fine
  (6,039 and 9,876 opaque pixels). Unrelated to the files themselves, but if
  you inline many of these on one page, duplicate ids like this can cross
  wires — see the note on inlining in the main README.

## Everything else

All 1,128 files parse as well-formed XML, none are empty, and none embed
raster data or reference anything over HTTP.
