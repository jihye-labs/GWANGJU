# Gwangju One Scroll Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive one-scroll web proposal for Parkment Gwangju using the approved Cultural Urban Editorial direction.

**Architecture:** Static HTML/CSS/JS implementation with semantic sections, code-rendered Korean text, and visual assets used as atmospheric references rather than baked-copy pages. Automated tests verify content coverage, section order, font rules, and rejected visual patterns.

**Tech Stack:** HTML5, CSS custom properties, vanilla JavaScript, Node.js built-in `node:test`.

## Global Constraints

- Korean is the main language.
- Korean font direction: S-Core Dream.
- English font direction: Pretendard.
- Use map only once, in the location/context chapter.
- Avoid diagonal and wavy section dividers.
- Do not use repeated full-map backgrounds after the location chapter.
- Preserve content depth from `design/web-proposal-content-map.md`.
- Hero must use `assets/hero.jpg` and must not include an ACC map pin label.
- Spatial Principle section must center the architectural section/space logic; EAT becomes a separate section below it.

---

### Task 1: Structural Content Test

**Files:**
- Create: `tests/site.test.mjs`
- Create: `package.json`

**Interfaces:**
- Consumes: `index.html`, `styles.css`
- Produces: a `npm test` command that fails until the site exists and includes required content.

- [ ] **Step 1: Write the failing test**

```js
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");

test("renders the required Parkment Gwangju proposal chapters in order", () => {
  const requiredIds = [
    "hero",
    "regeneration-shift",
    "location-context",
    "spatial-principle",
    "audience-journeys",
    "eat",
    "play",
    "sleep",
    "village-pass",
    "governance",
    "policy",
    "closing",
  ];

  let cursor = -1;
  for (const id of requiredIds) {
    const next = html.indexOf(`id="${id}"`);
    assert.ok(next > cursor, `${id} should appear after the previous section`);
    cursor = next;
  }
});

test("preserves the proposal content that must not be lost", () => {
  const requiredPhrases = [
    "교차로의 틈",
    "자립형 경제재생 거점",
    "광주 아시아 문화전당",
    "동명동 골목 상권",
    "다공성",
    "장소 기억 보존",
    "로컬 주민",
    "국내 관광객",
    "글로벌 관광객",
    "공유주방",
    "도심형 양조장",
    "어반 평상",
    "분산형 마을 호텔",
    "Village Pass",
    "Revenue Sharing",
    "공공 리츠",
    "전남대학교",
    "스마트팜",
    "지원이 아니라, 자생을 설계합니다",
  ];

  for (const phrase of requiredPhrases) {
    assert.match(html, new RegExp(phrase), `missing phrase: ${phrase}`);
  }
});

test("uses the approved visual rules", () => {
  assert.match(html, /assets\/hero\.jpg/, "hero image should be used");
  assert.doesNotMatch(html, /ACC 문화전당/, "hero should not include the rejected ACC pin label");
  assert.match(css, /S-Core Dream/, "Korean font stack should include S-Core Dream");
  assert.match(css, /Pretendard/, "English font stack should include Pretendard");
  assert.doesNotMatch(css, /skew|clip-path|polygon|rotate\(/, "avoid diagonal visual treatments");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL because `index.html` and `styles.css` do not exist yet.

### Task 2: Static Site Shell

**Files:**
- Create: `index.html`
- Create: `styles.css`
- Create: `script.js`

**Interfaces:**
- Consumes: content requirements from `design/web-proposal-content-map.md`
- Produces: semantic one-scroll page with twelve sections and reusable CSS classes.

- [ ] **Step 1: Implement semantic HTML sections**
- [ ] **Step 2: Implement Cultural Urban Editorial CSS**
- [ ] **Step 3: Add light JavaScript for scroll progress and active navigation**
- [ ] **Step 4: Run `npm test` and verify PASS**

### Task 3: Local Verification

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `script.js`

**Interfaces:**
- Consumes: implemented static page.
- Produces: locally served page that can be opened in a browser.

- [ ] **Step 1: Run `npm test`**
- [ ] **Step 2: Start local server with `python3 -m http.server 4173`**
- [ ] **Step 3: Report `http://localhost:4173`**

## Self-Review

- Spec coverage: The plan covers all required chapters, visual constraints, font rules, map rule, and content-preservation rules.
- Placeholder scan: No TBD/TODO placeholders remain.
- Type consistency: Static file names and test file paths are consistent across tasks.
