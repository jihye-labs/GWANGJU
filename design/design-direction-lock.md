# Design Direction Lock

## Project
- Page type: One-scroll web proposal for an urban regeneration masterplan.
- Primary goal: Explain Parkment Gwangju as a self-sustaining local regeneration platform connecting ACC, Dongmyeong-dong, local markets, stay programs, and public-private operation.
- Audience: Public stakeholders, private operators, local partners, cultural/urban planning reviewers, and portfolio viewers.
- Desired response: The viewer should feel that this is not a decorative redevelopment idea, but a credible place-based platform with cultural appeal, spatial clarity, and operating logic.

## Approved Core Direction
- Name: Cultural Urban Editorial.
- One-sentence concept: Present Parkment Gwangju as a readable, image-rich web proposal where cultural-city atmosphere, architectural logic, local program photography, and operating diagrams explain a self-sustaining regeneration platform.
- Direction mix and weights: Cultural city editorial 40%, architectural proposal 30%, local experience platform 20%, place branding 10%.

## Reference Decisions
| Reference | Role | Borrow | Avoid | Live-site confidence |
|---|---|---|---|---|
| assets/hero.jpg | Direct visual reference | Night skyline, ACC anchor, warm public lighting, people-scale plaza energy | Cold blue-only civic brochure mood, over-dark crop that hides public activity | Static image |
| Parkment Gwangju project brief | Structural reference | EAT / PLAY / SLEEP logic, public-private governance, ACC-Dongmyeong urban gap | Text-heavy policy report flow | Supplied content |
| Previous place-branding exploration | Negative calibration | Showed that stronger identity can help, but only when restrained | Overuse of stickers, labels, loud colors, poor readability | Generated comp |

## Visual Principles
1. Use the hero image as the atmospheric source, then let the rest of the page breathe with readable editorial sections.
2. Use large photography, strong Korean typography, calm grids, and clear explanation blocks before decorative graphic devices.
3. Use diagrams only where they clarify a mechanism: site logic, spatial principle, operating loop, itinerary, governance, and roadmap.
4. Balance warmth and credibility: the page should feel contemporary, but not trendy at the cost of legibility.

## Typography Direction
- Korean: S-Core Dream for Korean headlines, section titles, callouts, and body copy.
- English: Pretendard for English labels, microcopy, system tags, navigation, and numeric labels.
- Display: Korean-first editorial display type with architectural confidence; large but not luxury-fashion minimal.
- Body: Highly readable Korean sans serif, generous line height, moderate measure.
- UI labels: Korean is primary. Compact English may be used only where it clarifies system tags such as EAT / PLAY / SLEEP, roadmap stages, or diagram labels.
- Hierarchy: Use strong size and weight contrast between headline, program title, verb phrase, and body text. Experience sections should not feel typographically flat.
- Restrictions: Do not make the main message English-first. Do not use novelty type for long Korean copy. Do not use negative letter spacing.

## Color and Material Direction
- Dominant field: Soft Ivory `#F6F1E8` and Deep Ink `#181818`.
- Accent system: Civic Blue `#234E5F`, Clay Red `#A94A35`, Rice Gold `#D99A3D`, Muted Green `#5D7457`, Night Black Blue `#071923`.
- Section color rhythm: One dominant background, one text color, and one accent per viewport. Do not use brick, blue, green, and orange all at once.
- Contrast: High readability first. Use dark ink on light sections, ivory on dark sections, and muted accent colors for hierarchy rather than decoration.
- Material and lighting: Warm paper, concrete, brick, old wood, stainless steel, warm night photography, clean architectural linework.

## Image Behavior
- Composition: Image-first editorial layouts with large photography, calm grids, and restrained diagrams. Avoid card-heavy layouts and decorative sticker overload.
- Crop policy: Preserve recognizable ACC and city activity in hero crops. Avoid generic blurred city backgrounds.
- Layering: Use transparent map lines, route dots, sectional labels, and small iconography over imagery when useful.
- Product/model consistency: People should feel like local residents, travelers, students, chefs, brewers, and market visitors rather than generic stock models.

## Section Rhythm
| Section | Visual metaphor | Intensity 1-10 | Primary focal point | Quiet-space rule |
|---|---|---:|---|---|
| Hero | ACC night as the city anchor | 10 | City lights and proposal title | Keep text in open sky or dark overlay area |
| Why Now | Regeneration paradigm shift | 5 | Before/after logic diagram | Keep enough warm-paper space for reading |
| Why Here | ACC-Dongmyeong node map | 8 | Radius map and flow arrows | Do not cover key map labels |
| Core Concept | Beige map field with shadowed urban context | 6 | Simple ACC-Dongmyeong map, three photo insets, and EAT / PLAY / SLEEP nodes | Keep the map calm, sparse, and readable |
| Masterplan Overview | Porous local platform | 8 | Axonometric or layered site system | Avoid equal bento cards |
| EAT | Brick-toned local market band | 8 | Market and shared kitchen flow | Use warm paper panels inside the color field |
| PLAY | Navy/amber night brewery band | 9 | Day-to-night program timeline | Keep warm light as focal glow |
| SLEEP | Green courtyard stay band | 7 | Front desk to alley rooms network | Keep alley routes legible and calm |
| Village Pass | Night economy route | 8 | Guest movement as revenue line | Limit copy; emphasize path |
| Governance | Public-private operating stack | 5 | Revenue and ownership layers | Use clean diagram on warm paper |
| Policy | Partnership ecosystem | 5 | University-policy-local operator map | Avoid agency-logo clutter |
| Roadmap | Phased activation | 6 | 0-3 phase timeline | Keep phase labels short |
| Closing | Return to night city | 9 | Final proposition | Leave emotional breathing room |

## Motion Tone
- Allowed: Slow parallax, map line drawing, number count-up, section reveal, route tracing.
- Avoid: Flashy scroll hijacking, excessive 3D spins, decorative blobs, generic gradient animation.
- Reduced-motion expectation: All information remains visible without motion.

## Baked Visual / Code-Later Split
| Element | Image | Code | Hybrid | Notes |
|---|:---:|:---:|:---:|---|
| City atmosphere and hero imagery | x |  |  | Use as photo/background asset |
| Long Korean body copy |  | x |  | Must remain readable and editable |
| Decorative map texture | x |  | x | Base can be image; labels should be code later |
| Section titles and navigation |  | x |  | Accessibility-critical |
| Complex environmental collages | x |  |  | Market, brewery, stay mood visuals |
| Infographic geometry |  | x | x | Static JPG comps can preview; final should be recreated in HTML/SVG where possible |
| Metrics and source labels |  | x |  | Must be editable and accurate |

## Rejected Patterns
- Generic SaaS dashboard hero.
- Blue-only civic brochure palette.
- Beige/navy public-report styling as the default look.
- Loud place-brand sticker systems that damage readability.
- Too many accent colors in one viewport.
- Repeated three-card rows for every concept.
- Overcrowded all-in-one infographic maps.
- Repeating the same map composition across multiple chapters.
- Diagonal or wavy section dividers that make the page feel like presentation slides.
- Decorative dotted routes running through the whole page without clear information purpose.
- Overly old-fashioned urban-planning report visuals.
- Random floating gradient orbs.
- Fake testimonials or unsupported metrics.
- Full-page text report pasted into a webpage.

## Do Not Change
- The ACC night image is the first visual anchor.
- The proposal spine remains EAT / PLAY / SLEEP.
- The mood must balance local warmth with masterplan credibility.
- Warm beige paper is the default base, but the one-scroll page should include selective color sections so the rhythm does not become flat.
- The map appears as a single contextual chapter, then the story shifts to spatial stack, program chapters, and operating model.
- Main page language remains Korean-first, with English used only as supporting labels where helpful.
- Label ACC as "광주 아시아 문화전당" in Korean-first contexts.
- Remove the hero map marker and label that says "ACC 문화전당"; the hero should not call out ACC with a pin.
- Do not place a decorative underline directly beneath the Parkment Gwangju title in the Core Concept section.
- REITs remains a cautious option, not a confirmed business structure.

## Open Risks
- Some supporting image scenes may need custom generation or careful sourcing to avoid stock-photo sameness.
- Source-backed numbers should be verified before final code/content publication.
- Diagrams generated as JPG should be treated as visual direction, not final accessible text.
