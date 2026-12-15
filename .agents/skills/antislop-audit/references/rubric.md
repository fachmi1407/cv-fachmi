# Anti-Slop Audit Rubric (Detailed Reference)

## 1. Web UI Anti-Slop Signals
- **Box-in-Box Fatigue:** Outer `.card` containers wrapping inner grids of smaller cards. Prefer flat layout rhythm, whitespace, and hairline dividers (`1px solid var(--color-divider)`).
- **Generic AI Template Clichés:** Numbered monospace section eyebrows (`01 / ...`), faint CSS grid overlays on hero cards, double glowing avatar rings, and uniform glowing pills on every datum.
- **Badge Blindness:** When years, roles, counts, file types, and tags all use identical pill badges, nothing stands out. Reserve pills for primary signifiers (e.g., `Featured`, active filters) and use calm typography for secondary metadata.
- **Chart Junk:** Oversized charts displaying trivial low-cardinality numbers that push primary content below the fold. Keep summary charts slim or inline.
- **Layout & Interaction Defects:** Asymmetric column heights creating blank voids; ScrollSpy failing on tall sections (`threshold > 0` with narrow `rootMargin`); toast notifications overlapping centered modals; cramped SVG diagram labels.

## 2. Copywriting Anti-Slop Signals
- **Restatement Filler:** Generic "Outcome" or "Impact" paragraphs that merely paraphrase responsibilities with vague praise (*"berjalan optimal"*, *"terjaga stabil"*, *"meningkat secara konsisten"*) without real metrics. Cut filler rather than fabricating numbers.
- **Cross-Section Repetition:** Hero lead and About Me opening repeating the same sentence structure and keyword list back-to-back.
- **Instructional UI Copy:** Subtitles telling users how to click tabs, accordions, or buttons (*"Filter berdasarkan... atau klik..."*). Self-evident UI needs no manual.
- **Developer Meta-Boilerplate:** Footers advertising the tech stack (*"Built with Semantic HTML5, CSS3 & Vanilla JS"*) on non-developer-tool portfolios.
- **Half-Baked Localization:** Language switchers that translate headings/buttons while leaving 70–80% of body content in the original language. Either localize 100% or commit cleanly to one crisp language.
- **Register Drift:** Slang or casual terms sitting next to formal enterprise engineering credentials without editorial intent.

## 3. Code & Architecture Anti-Slop Signals
- **Copy-Pasted Helpers:** Utility functions (`escapeHtml`, date formatters, focus traps) duplicated across multiple files instead of one shared module.
- **Double Source of Truth:** Maintaining identical datasets manually in both HTML and JS (risk of silent drift). Prefer a single data source with concise `<noscript>` fallback.
- **Over-Fragmentation vs Monolith:** Shipping 15–20 tiny CSS/JS files (some <50 lines) alongside a single 1,400-line CSS file. Aim for balanced, cohesive modules.
- **Overbroad Selectors:** Destructive DOM operations like `querySelectorAll('svg').forEach(el => el.remove())` in print/export routines that accidentally wipe diagrams instead of targeting UI icons specifically.
