---
name: antislop-audit
description: >-
  Use this skill when the user asks for an anti-slop audit or cleanup of web UI,
  copywriting/text, or frontend code to detect and eliminate generic AI-template
  cliches, filler copy, half-baked features, duplicated helpers, visual noise,
  and architectural bloat.
---

# Anti-Slop Audit Skill (Web UI, Copywriting & Code)

This skill guides a ruthless, evidence-based audit across three layers — **Web UI**, **Copywriting**, and **Code** — to strip away AI-generated tropes, decorative clutter, redundant prose, and over-fragmented boilerplate while preserving real user value.

## Procedure

### 1. Ground the Audit in Real Artifacts
- Inspect actual rendered views (screenshots or live local preview across desktop & mobile) — never judge UI from CSS alone.
- Scan HTML, CSS, and JS files directly to gather exact file paths, line numbers, duplicated helpers, inline styles/handlers, and word choices.
- Do **not** modify source code during an audit-only request; wait for approval unless the user explicitly asks to audit and fix.

### 2. Evaluate the Three Anti-Slop Pillars
Use the detailed rubric in [references/rubric.md](./references/rubric.md) to score and log findings with concrete file/line evidence:
1. **Web UI Anti-Slop:** Detect card-in-card nesting, numbered monospace eyebrows (`01 /`), badge/pill blindness, chart junk pushing real content below the fold, garish accent strips, broken ScrollSpy on tall sections, asymmetric column voids, and modal/toast collisions.
2. **Copywriting Anti-Slop:** Detect redundant Hero-vs-About repetition, artificial generic outcomes restating responsibilities, developer meta-footers (*"Built with HTML5/CSS3..."*), instructional subtitles explaining obvious UI, slang mismatching audience register, and half-baked i18n toggles that leave body content untranslated.
3. **Code Anti-Slop:** Detect copy-pasted utilities (`escapeHtml`, debounce, formatters), double sources of truth (duplicated static HTML vs JS data), over-split micro-files causing request waterfalls, bloated single-file CSS monoliths, and overly broad DOM selectors (e.g., blanket `svg` stripping).

### 3. Deliver a Structured, Actionable Report
Present findings in three concise tables (**Web UI**, **Tulisan / Copywriting**, **Code & Architecture**), each row containing:
- **Temuan** (specific pattern name)
- **Bukti Aktual** (exact file link + line number or screenshot observation)
- **Masalah Anti-Slop** (why it hurts visual craft, credibility, or maintainability)
- **Rekomendasi Perbaikan** (concrete, minimal-risk fix)

### 4. Verification Checklist (When Executing Fixes)
After applying approved anti-slop fixes, verify:
1. Visual inspection of updated screenshots (Hero, content grids, modals, mobile 360px).
2. Zero console errors, zero broken assets, zero horizontal overflow across desktop/tablet/mobile.
3. Zero duplicated helper definitions, zero leftover cliché strings, and accurate ScrollSpy on every section.
