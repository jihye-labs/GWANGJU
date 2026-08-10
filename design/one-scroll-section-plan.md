# Parkment Gwangju One-Scroll Section Plan

## Direction
- Style: Civic Map Editorial
- Mood: Sophisticated Korean urban-regeneration proposal with warm civic credibility and selective local color.
- Korean font: S-Core Dream
- English font: Pretendard
- Base field: Warm beige paper texture
- Color rhythm: Night navy hero, beige map/story sections, brick/navy/green experience bands, warm-paper governance sections, night closing.

## Revised Scroll Strategy

The previous section plan risked feeling like separate proposal slides. The final website should instead behave like a long editorial scroll:

- Fewer top-level chapters, each with 2-4 internal scroll beats.
- Sticky visuals that stay on screen while text, labels, and routes build progressively.
- Existing JPG comps become art-direction references for panels, backgrounds, and transitions, not isolated full-screen slides.
- Text depth increases: each chapter needs short headline copy, explanatory paragraphs, micro captions, and diagram labels.
- Scrolling should feel like moving through a place and business model, not clicking through pages.

## Long-Scroll Chapter Structure

| Chapter | Approx Scroll Length | Role | Visual System | Internal Beats |
|---:|---|---|---|---|
| 01 Hero / Thesis | 100-120vh | Establish the proposition | Full-bleed ACC night image, subtle map overlay, no ACC pin label | Title, one-line thesis, short executive summary, scroll cue |
| 02 The Urban Gap | 180-220vh | Explain why this site matters | Warm paper field, sticky beige map, radius rings, photo insets | Problem shift, ACC cultural pull, Dongmyeong local pull, why the gap is valuable |
| 03 Platform System | 220-280vh | Build the EAT / PLAY / SLEEP logic | Sticky shadow map that progressively draws routes and nodes | EAT appears, PLAY appears, SLEEP appears, circular economy diagram resolves |
| 04 Experience Economy | 300-360vh | Make the programs feel real | Colored bands that flow into one another, photos, short copy, day/night rhythm | EAT detail, shared kitchen loop, PLAY brewery/pyeongsang, SLEEP village hotel, Village Pass route |
| 05 Operating Model | 220-260vh | Prove feasibility | Warm paper information design, operating stack, revenue loop, roadmap | Governance stack, revenue streams, policy/university partnership, phased roadmap |
| 06 Closing / Model | 100-140vh | End with the larger argument | Night map field, glowing local route nodes | Final thesis, impact summary, CTA/footer |

## Content Density Target

Each chapter should contain enough content to feel like a real website section rather than a slide:

| Chapter | Minimum Text Depth | Diagram Depth | Image Depth |
|---|---|---|---|
| Hero / Thesis | 1 headline, 1 subtitle, 1 executive paragraph | Light map overlay | 1 full-bleed image |
| The Urban Gap | 1 headline, 3 explanatory blocks, 4 anchor captions | Radius map, route logic | 3 small insets |
| Platform System | 1 headline, 3 program explanations, 1 synthesis statement | Progressive node/route system | 3 program insets |
| Experience Economy | 1 headline, 4-5 subsections, captions for each program | Flow line from EAT to PLAY to SLEEP to Village Pass | 5-7 images |
| Operating Model | 1 headline, 3 explanatory modules, 1 roadmap explanation | Stack, loop, timeline, ecosystem map | Optional thin city strip |
| Closing / Model | 1 final headline, 1 closing paragraph, 3 impact bullets | Glowing route network | 1 night image |

## Scroll Interaction Direction

- Hero: static first view with subtle route-line shimmer.
- The Urban Gap: map stays sticky; left copy changes from problem to opportunity.
- Platform System: EAT / PLAY / SLEEP nodes appear one by one as the user scrolls.
- Experience Economy: colored bands should overlap vertically, not appear as separate slides.
- Operating Model: diagrams can step through tabs or scroll reveals, but remain in one continuous chapter.
- Closing: return to dark navy, with route nodes already introduced earlier now glowing as one system.

## Revised Section Rhythm

| Beat | Background | Intensity | Notes |
|---|---|---:|---|
| Opening | Night navy image | 10 | Emotional anchor |
| Context | Warm paper | 5 | Slower reading zone |
| Map Build | Warm paper with sticky map | 7 | Web-like progressive reveal |
| Color Experience | Brick / navy / green bands | 9 | Longest, richest chapter |
| Business Logic | Warm paper | 6 | Credibility and clarity |
| Closing | Night navy map | 8 | Emotional resolution |

## Image / Code Split
- Image assets: night city mood, market/brewery/stay photos, map textures, atmospheric bands.
- Code text: all Korean body copy, navigation, source notes, statistics, CTA, exact labels.
- Hybrid: maps, route lines, timelines, revenue loops. JPG comps define art direction; final implementation should rebuild key labels and geometry in HTML/SVG/CSS where readability matters.

## Priority JPG Comps
1. `01-hero-v3-no-acc-pin.jpg` - approved hero direction.
2. `03-why-here-v1.jpg` - useful for The Urban Gap, but should become part of a longer sticky-map chapter.
3. `02-core-system-v4.jpg` - approved core map direction, should be adapted into progressive route/node reveal.
4. `04-experience-bands-v2-typography.jpg` - approved color-band direction, should become a long experience chapter rather than one screen.
5. `10-governance-roadmap-v2.jpg` - useful as Operating Model direction, but final page should break it into scroll beats.
6. `13-closing-v1.jpg` - approved closing direction.

## Next Design Task

Generate one long-scroll storyboard comp, not another isolated section. The storyboard should show vertical continuity across 3-4 viewport heights: warm paper map transitioning into colored EAT / PLAY / SLEEP bands, then into governance. This will test whether the site feels like a web experience rather than slide pages.
