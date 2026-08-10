# Parkment Gwangju Asset Redesign Plan

## Diagnosis

The current implementation used cropped fragments from exploratory comps. This was useful for quickly restoring visual richness, but it is not production-quality design.

## What Is Wrong Now

### 1. Crops Are Not Section-Native

The derived assets were cut out of full-page mockups, so they inherit wrong margins, baked labels, partial text, and mismatched framing.

Examples:
- `assets/derived/location-map.jpg` contains useful map language, but it is still a crop from a broader comp and has inconsistent text scale.
- `assets/derived/eat-loop.jpg` is too small for final use and contains baked microcopy.
- `assets/derived/village-pass-itinerary.jpg` is very wide and shallow, so it becomes hard to read in the current page.

### 2. Text Is Baked Into Images

Generated Korean inside JPGs is unreliable. Final explanatory copy, captions, labels, metrics, and source notes must be HTML/SVG text.

### 3. Tone Is Inconsistent

Some crops feel architectural and refined; others feel like generated infographics. The final site needs one consistent tone:

**Cultural Urban Editorial**
- large photography
- calm grid
- strong Korean type
- restrained color
- clean diagrams
- no sticker overload
- no old public-report beige/navy default

### 4. Pictograms Are Not Yet A System

Current icons come from generated comps or CSS approximations. They do not share stroke width, corner logic, scale, or mood.

## Asset Decision Table

| Current Asset | Current Use | Verdict | Next Action |
|---|---|---|---|
| `assets/hero.jpg` | Hero background | Keep | Use as real hero image with code-rendered text |
| `assets/derived/location-map.jpg` | Location section | Remake | Generate/design a clean map background without baked text; overlay labels in HTML/SVG |
| `assets/derived/spatial-section.jpg` | Spatial principle | Keep as reference, remake cleaner | Recreate as dedicated architectural visual, centered, no tiny baked labels |
| `assets/derived/eat-market.jpg` | EAT photo | Replace | Generate a dedicated market photo/scene, no baked text |
| `assets/derived/eat-loop.jpg` | EAT loop | Redraw in code | Use HTML/SVG diagram with controlled Korean labels |
| `assets/derived/play-brewery.jpg` | PLAY photo | Replace or regenerate | Dedicated brewery/pyeongsang image, no baked signs/text |
| `assets/derived/sleep-rooms.jpg` | SLEEP image strip | Replace | Dedicated stay image set or three separate image assets |
| `assets/derived/village-pass-itinerary.jpg` | Village Pass flow | Redraw in code | Use code-rendered itinerary with icons |
| `assets/derived/governance-diagram.jpg` | Governance visual | Redraw in code | Use modular HTML/SVG diagrams for readability |

## New Asset System

### A. Photography / Scene Assets

These should be bitmap images, ideally generated or sourced as clean visuals without text.

1. `hero-night-city`
   - Existing `assets/hero.jpg`
   - Role: emotional opening and closing atmosphere

2. `market-anchor`
   - Scene: open local market, produce, prepared food, warm interior, people scale
   - Use: EAT
   - No text, no signage, no labels

3. `brewery-pyeongsang`
   - Scene: brewery tanks, warm evening pyeongsang, people sitting, amber light
   - Use: PLAY
   - No readable signage

4. `village-stay`
   - Scene: quiet courtyard stay, old house, warm room lighting
   - Use: SLEEP
   - No hotel branding text

5. `smartfarm-livinglab`
   - Scene: small urban food lab, herbs, chef/research collaboration
   - Use: Policy & Partnership
   - No futuristic sci-fi look

### B. Pictogram System

Create as code-native SVG or CSS/icon components, not JPG crops.

Style:
- 1.75px stroke
- rounded line caps
- no filled cartoon icons
- no heavy app-icon style
- single-color per section

Required icons:
- cultural anchor
- alley commerce
- local supply
- stay asset
- porosity
- upcycling/material memory
- market
- shared kitchen
- brewery
- pyeongsang
- village hotel
- village pass
- public asset
- private operation
- local merchant
- university/policy
- revenue sharing

### C. Infographic System

These should be code-rendered using HTML/SVG so Korean text is readable and editable.

1. Regeneration shift
   - Three modules: 기존 방식 / 한계 / 파크먼트 방식

2. Location context
   - One map-like panel only
   - Graphic background can be image
   - Labels and stats are HTML/SVG

3. Spatial principle
   - Dedicated architectural section visual
   - Large central image
   - Captions in HTML

4. EAT operating loop
   - Local supplier -> shared kitchen -> young chef + old merchant -> visitor purchase -> local revenue

5. PLAY day-night timeline
   - 낮 클래스 -> 저녁 펍 -> 밤 버스킹/플리마켓/야외영화

6. SLEEP typology
   - Front desk / capsule / madang stay / old inn / alley route

7. Village Pass itinerary
   - One-night journey
   - Partner chips

8. Governance & revenue
   - Operating stack
   - Revenue grid
   - cautious REITs note

9. Policy partnership
   - RISE / local creator / glocal district / Jeonnam National University living lab

## Revised Implementation Strategy

### Step 1. Stop Using Bad Crops As Final Assets

Remove or visually down-rank the current derived JPG crops. Keep them only as temporary references.

### Step 2. Generate Clean Scene Images

Create 3-4 dedicated image assets:
- EAT market scene
- PLAY brewery/pyeongsang scene
- SLEEP village stay scene
- Policy smartfarm living lab scene

Each generated scene must have:
- no baked text
- no logos
- no fake signage
- consistent warm photographic tone
- enough negative space for code-rendered captions

### Step 3. Redraw Infographics In Code

Replace image-based diagrams with HTML/SVG:
- location labels
- EAT loop
- PLAY timeline
- SLEEP typology
- Village Pass itinerary
- governance/revenue modules

### Step 4. Build A Pictogram Component Set

Use inline SVG symbols or CSS components so every icon shares one visual system.

### Step 5. Recompose Page Sections

Use this hierarchy:

1. Photo or architectural visual carries atmosphere.
2. HTML headline and body copy explain the idea.
3. SVG/HTML infographic clarifies the mechanism.
4. Pictograms support scanning, not decoration.

## Immediate Next Work

Do not continue polishing the current crop-based version. The next pass should:

1. Remove the rough crop images from final layout.
2. Keep `assets/hero.jpg`.
3. Generate new clean image assets for EAT, PLAY, SLEEP, and Policy.
4. Implement reusable pictogram SVGs.
5. Rebuild diagrams as HTML/SVG.
6. Re-run tests and inspect the browser.

## Quality Bar

A section is acceptable only if:
- its Korean text is HTML, not baked into JPG;
- its image crop looks intentional at desktop and mobile;
- its diagram can be read without zooming;
- it uses no more than one accent color;
- it clearly answers a proposal question from `web-proposal-content-map.md`.
