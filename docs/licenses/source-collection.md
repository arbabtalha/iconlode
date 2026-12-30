# SVG Collection V3 — 25,984 icons, 34 topic folders

Packaged: 2026-11-25 · supersedes V2 (`SVG-Icons-All-V2-25984.zip`)

Every file is a standalone, well-formed SVG. Nothing was re-encoded, traced,
resized, optimised or otherwise modified — each file is original vector data
from its upstream source.

**New in V3: `by-topic/`.** The same 25,984 icons, re-organised into 34 topic
folders by subject. Education project? Open `by-topic/education/`. Social
project? `by-topic/social-media/`. Nothing was removed or altered to do this —
the by-source folders are untouched and the topic folders hold copies.

V2's addition, the svgl logo library (1,128 files) in numbered sequence, is
still in `svgl-logos/`.

---

## What's inside

| Family | Folder | Files | License |
|---|---|---|---|
| Bootstrap Icons v1.13.2 | `bootstrap-icons/` | 2,078 | MIT |
| Feather v4.29.2 | `feather/` | 287 | MIT |
| Streamline, 21 open-source sets | `streamline/` | 22,491 | CC BY 4.0 |
| **svgl logo library** | `svgl-logos/` | **1,128** | MIT (code) — see note |
| **Unique icons** | | **25,984** | |
| Same icons, re-sorted by subject | `by-topic/` (34 folders) | 46,125 copies | as above |

### Streamline sets (all CC BY 4.0)

| Set | Folder | Icons |
|---|---|---|
| Streamline | `streamline/streamline/` | 3,000 |
| Streamline Color | `streamline/streamline-color/` | 2,000 |
| Ultimate Free | `streamline/streamline-ultimate/` | 1,999 |
| Ultimate Color | `streamline/streamline-ultimate-color/` | 998 |
| Flex Free | `streamline/streamline-flex/` | 1,500 |
| Flex Color | `streamline/streamline-flex-color/` | 1,000 |
| Sharp Free | `streamline/streamline-sharp/` | 1,500 |
| Sharp Color | `streamline/streamline-sharp-color/` | 1,000 |
| Plump Free | `streamline/streamline-plump/` | 1,499 |
| Plump Color | `streamline/streamline-plump-color/` | 1,000 |
| Freehand Free | `streamline/streamline-freehand/` | 1,000 |
| Freehand Color | `streamline/streamline-freehand-color/` | 1,000 |
| Logos Free | `streamline/streamline-logos/` | 1,362 |
| Emojis | `streamline/streamline-emojis/` | 787 |
| Pixel Free | `streamline/streamline-pixel/` | 662 |
| Kameleon Color | `streamline/streamline-kameleon-color/` | 600 |
| Cyber Free | `streamline/streamline-cyber/` | 500 |
| Cyber Color | `streamline/streamline-cyber-color/` | 500 |
| Block | `streamline/streamline-block/` | 300 |
| Stickies Color | `streamline/streamline-stickies-color/` | 200 |
| Memes | `streamline/streamline-memes/` | 84 |

### Other files

- `CATALOG.csv` — one row per file: family, set, name, path, viewBox, width,
  height, byte size. 25,984 rows.
- `svgl-logos/SEQUENCE.csv` — the svgl sequence map (see below).
- `svgl-logos/KNOWN-DEFECTS.md` — **read this before using svgl logos.**
- `LICENSES/` — full legal text for each license.

---

## `by-topic/` — browse by what you're building

34 folders, organised by project domain rather than by source library. Open the
one that matches your project and every relevant icon is already there.

| `ui-interface/` | 9,363 |
| `technology-devices/` | 3,868 |
| `programming-dev/` | 2,307 |
| `communication/` | 2,199 |
| `people-users/` | 2,079 |
| `media-entertainment/` | 1,934 |
| `shopping-ecommerce/` | 1,908 |
| `brands-logos/` | 1,878 |
| `travel-maps/` | 1,840 |
| `finance-money/` | 1,829 |
| `design/` | 1,515 |
| `files-documents/` | 1,462 |
| `business-work/` | 1,268 |
| `emoji-reactions/` | 1,197 |
| `social-media/` | 1,109 |
| `music-audio/` | 971 |
| `photography/` | 958 |
| `nature-animals/` | 917 |
| `health-medical/` | 813 |
| `food-drink/` | 761 |
| `weather/` | 613 |
| `security/` | 573 |
| `data-analytics/` | 557 |
| `education/` | 551 |
| `shipping-delivery/` | 549 |
| `transportation/` | 532 |
| `gaming/` | 488 |
| `date-time/` | 476 |
| `ai/` | 400 |
| `culture-religion/` | 380 |
| `real-estate/` | 334 |
| `science/` | 234 |
| `sports-fitness/` | 211 |
| `legal/` | 51 |

**An icon appears in every topic it belongs to**, so a graduation cap is in
`education/` and a hospital building is in both `health-medical/` and
`real-estate/`. That is why the folders add up to 46,125 files across 25,984
unique icons. Nothing is exclusive to one folder.

**Filenames say where a copy came from:**

```
education/bootstrap-icons--mortarboard.svg
education/streamline-flex--graduation-cap-remix.svg
education/svgl-logos--215-coursera.svg
```

`<source>--<icon>.svg`, so the same icon from two libraries never collides and
you can always trace a file back to its source folder.

**Nothing was moved.** The originals are still in `bootstrap-icons/`,
`feather/`, `streamline/` and `svgl-logos/`, byte-identical. `by-topic/` is
purely additive.

### How the topics were assigned

Three signals, strongest first:

1. **The library's own category metadata** — Bootstrap Icons' per-icon
   frontmatter (`categories`, 29 values), Streamline's Iconify `metadata.json`
   (`categories`, 125 values across 21 sets), and svgl's `svgs.ts` `category`
   field (41 values). These vocabularies were mapped onto the 34 topics.
2. **Bootstrap Icons' own 6,421 tags.**
3. **Keyword rules on the icon name**, with Streamline style suffixes stripped
   first so `carrot-flat` matches on *carrot*, not *flat*.

Signals 1 and 2 cover 25,700 of 25,984 files — that is the libraries' own
classification, not mine. Every assignment is recorded with its reason in
**`TOPICS.csv`** (columns: source path, topic filename, topics, source
categories, tags, and `topic<=reason` pairs), so you can audit or re-cut any
folder.

**Coverage: 25,984 of 25,984 files (100%) have at least one topic.**

### Known limits — read before trusting a folder

Keyword classification is not perfect, and I would rather flag it than hide it:

- **Over-inclusion is deliberate.** Recall was favoured over precision so a
  folder is a good place to *start looking*, not a guarantee that every file
  belongs. Expect a few odd entries.
- **Streamline's `WorkEducation` category merges work and education**, so
  office icons (briefcase, office building) appear in `education/`. That is
  upstream's category, not an inference. They are also in `business-work/`.
- **A few genuinely ambiguous cases.** `ufo` sits in `science` because
  Streamline files it under `SchoolScience`. `signal` sits in `social-media`
  because Bootstrap tags it `social` (the Signal app). Both are the source
  library's own call.
- **`legal/` is small (51)** because only a handful of icons are legal-specific
  in any source library.
- I audited and fixed the systematic errors I could find: Streamline's `-flat`
  style suffix was dumping ~2,500 unrelated icons into `real-estate`, `line`
  and `network` were polluting `social-media`, `glass` was catching magnifying
  glasses in `food-drink`, and `apple-logo` was being filed as fruit. Brand
  marks are now excluded from generic keyword topics.

If a topic looks wrong for your use, `TOPICS.csv` tells you exactly why each
icon landed where it did.


---

## The svgl sequence

svgl files are numbered `001`–`680` in **the exact order svgl's own catalog
lists them** (`src/data/svgs.ts`), which is the order svgl.app displays them.

Variants of one brand share the parent number, so every form of a brand sorts
together:

```
003-attio-dark.svg
003-attio-light.svg
003-attio-wordmark-dark.svg
003-attio-wordmark-light.svg
```

That gives 680 sequence numbers covering 1,128 files — 252 brands have more
than one variant, up to 4 each. Sorting the folder by filename walks the whole
library in catalog order.

`SEQUENCE.csv` maps every number back to its title, subtitle, category,
variant, original upstream filename, and brand URL.

Sequence **375 is intentionally empty**: upstream lists PyCharm twice
(`370-jetbrains-pycharm.svg` and a second bare "PyCharm" entry), both pointing
at the same `pycharm.svg`. The file is delivered once, at 370, and the
duplicate is noted in `SEQUENCE.csv`.

---

## Licensing — read this before shipping

**MIT (Bootstrap Icons, Feather)** — do anything you like, commercial
included. Keep the copyright and permission notice with the software
(`LICENSE.txt` in each folder).

**CC BY 4.0 (all Streamline sets)** — free for personal and commercial use,
but **attribution is mandatory**. Suggested credit:

```
Icons by Streamline (https://www.streamlinehq.com/) — CC BY 4.0
https://creativecommons.org/licenses/by/4.0/
```

**svgl — the important one.** The svgl *code* is MIT, but that license covers
the software, **not the logos**. These are third-party brand marks and
trademarks belonging to their respective owners. MIT on the repo does not
grant you rights to the marks. Use them the way brand guidelines allow —
typically to indicate compatibility, integration, or attribution — and do not
imply endorsement. Each brand's URL is in `SEQUENCE.csv` (`brand_url`), and
many brands publish a press kit there. When in doubt, check the owner's brand
page. This is not legal advice.

Two further Streamline caveats:

1. `streamline/streamline-logos/` also contains redrawn brand marks. Same
   principle: the vectors are CC BY 4.0, the trademarks are not yours.
2. Streamline's *free-tier web library* (116,405 icons, 118 sets) is separate
   from these open-source sets and carries a **100-icons-per-project cap**.
   It is not in this archive. The 21 collections here — the ones Streamline
   publishes as open source — have no such cap.

---

## Using the files

**Monochrome icons** (`bootstrap-icons/`, `feather/`, most Streamline, and
most svgl marks) use `currentColor` and inherit your text colour:

```html
<span style="color:#e11d48"><!-- inline the .svg contents --></span>
```

**Colour files** — Streamline `*-color`, `*-emojis`, `*-memes`,
`*-stickies-color`, `*-kameleon-color`, `*-pixel`, and the svgl brand marks —
carry fixed hex values. Don't apply `currentColor` to them.

**Dark/light variants.** svgl `-dark` files are often white artwork meant for
dark backgrounds. `597-openrouter-dark.svg` is pure `#ffff` — it looks like an
empty file on a white page but is not broken.

**ViewBox sizes vary by set.** 16×16 for Bootstrap Icons and Feather, 14×14
for Streamline core, 40×40 / 100×100 for some colour sets, and svgl marks range
from 20 to 1080. Scale from the viewBox, never by hard-coding pixels.

**Inlining several svgl files on one page:** at least `gimp.svg` and
`rsbuild.svg` both define `id="w"`, so duplicate ids can cross wires. Prefix
ids if you inline many at once. (I did *not* rewrite ids in the svgl files —
they are upstream bytes. The Streamline, Bootstrap and Feather files *were*
given unique ids per file during generation, so those are safe to inline.)

---

## Integrity verification

Every file was parsed as XML and checked after generation, then again after
the archive round-trip.

```
Total .svg files scanned : 72109   (25,984 originals + 46,125 topic copies)
  malformed XML              : 0
  wrong root element         : 0
  empty icon body            : 0
  invalid viewBox size       : 0
  unsafe filename            : 0
RESULT: ALL CLEAN
```

All 46,125 topic copies were also SHA-256 compared against their source file:
0 mismatches. And all 25,994 V2 members were re-checked in V3 — 0 missing,
0 changed.

Additionally, all 1,128 svgl files were rendered in **Chromium 159**
(Playwright headless) and checked for blank output: 1,127 rendered visibly,
1 did not (`663-leedlime.svg`, missing viewBox). Full findings, including the
seven files with dangling internal references that Chromium tolerates but
stricter tools may not, are in **`svgl-logos/KNOWN-DEFECTS.md`**.

Two svgl files have no `viewBox` on the root element and are excluded from the
"missing viewBox" counter above for that reason; they are documented in
KNOWN-DEFECTS rather than silently patched.

---

## Provenance

| Source | Origin | Version |
|---|---|---|
| Bootstrap Icons | `github.com/twbs/icons` tag `v1.13.2`, `icons/` | 1.13.2 |
| Feather | `github.com/feathericons/feather` tag `v4.29.2`, `icons/` | 4.29.2 |
| Streamline | Official `@iconify-json/streamline*` npm packages, rendered with Iconify's own `@iconify/utils` | 1.2.x |
| svgl | `github.com/pheralb/svgl` branch `main`, `static/library/`, sequence from `src/data/svgs.ts` | as cloned 2026-11-25 |

Streamline icons were rendered from Iconify's JSON into standalone SVGs using
Iconify's official renderer, so viewBoxes, transforms and dimensions match how
Iconify itself draws them. svgl files are byte-identical copies of the
upstream files — no processing at all.
