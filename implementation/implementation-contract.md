# Implementation Contract

## Project
- Framework: Static HTML.
- Styling: CSS custom properties and responsive CSS Grid.
- Routing: Single page anchors.
- Existing conventions: No existing implementation files in this project folder.

## Visual Source of Truth
- Approved reference board: `/Users/jihyelee/Downloads/생성된 이미지 1 (1).png` for richer 01-10 proposal density, photo usage, icon usage, and infographic rhythm.
- Current hero and closing/footer are preserved from the existing site because the user approved their tone.
- Approved comp: `outputs/design-comps/04-spatial-eat-v1.jpg` for layout restraint and spatial section quality.
- Design lock: `design/design-direction-lock.md`.
- Taste handoff: `design/taste-handoff.md`.

## Global Layout
- Design canvas: Fluid browser viewport.
- Content zone: `min(1180px, calc(100% - 48px))` desktop, `calc(100% - 32px)` mobile.
- General container: Centered section inner wrappers.
- Spacing strategy: Long editorial chapters with 96-140px vertical padding on desktop and 72-96px on mobile.

## Section Strategy
| Order | Section | Responsive strategy | Source asset | Code UI | Key interaction | Mobile rule |
|---:|---|---|---|---|---|---|
| 1 | Hero | Scene Scale | `assets/hero.jpg` | Title, summary, nav | Scroll cue | Text stacks above tags |
| 2 | Regeneration Shift | Content Flow | None | Existing/current/Parkment comparison board | Reveal on scroll | Single column |
| 3 | Location Context | Responsive Recomposition | `assets/generated/why-here-map-focus.jpg` | Korean reason list and cropped approved location map | None | Figure stacks below text |
| 4 | Spatial Principle | Responsive Recomposition | `assets/generated/spatial-principle-board.png` | Web-rendered section labels, material labels, route caption, basis notes | None | Diagram and notes stack |
| 5 | Audience Journeys | Content Flow | Generated section photos | Persona journey matrix with photo thumbnails | None | Matrix becomes stacked cards |
| 6 | EAT | Responsive Recomposition | `assets/generated/market-anchor.jpg` | Operating loop and circular ecosystem with SVG pictograms | None | Loop becomes vertical |
| 7 | PLAY | Responsive Recomposition | `assets/generated/urban-brewery-main.png`, `assets/generated/urban-brewery-triptych.png` | Quote, enriched time schedule, and coordinated brewery image strip | None | Timeline stacks |
| 8 | SLEEP | Responsive Recomposition | `assets/generated/village-hotel-main.png`, `assets/generated/village-front-desk.jpg`, `assets/generated/village-room.jpg`, `assets/generated/village-stay.jpg` | Room network, distinct stay gallery, room cards | None | Gallery/cards stack |
| 9 | Village Pass | Content Flow | None | Time-based route diagram, top-right emphasis card, and partner services | None | Route stacks vertically |
| 10 | Governance | Content Flow | None | Governance, revenue diversification, structure issues | None | Modules stack |
| 11 | Policy | Responsive Recomposition | `assets/generated/smartfarm-livinglab.jpg` | Policy network and program examples with pictograms | None | Cards stack |
| 12 | Closing | Scene Scale | `assets/hero.jpg` | Impact bullets/footer | None | Text over dark field |

## Shared Coordinate Systems
| Section | Canvas | Scale rule | Overlay rule | Minimum readable state |
|---|---|---|---|---|
| Hero | Viewport | Background cover | Text in content zone | 320px width |
| Closing | Viewport | Background cover | Text in content zone | 320px width |

## Breakpoints
| Range | Layout behavior | Typography behavior | Asset behavior |
|---|---|---|---|
| 0-699px | Single-column flow | H1 48px max, body 16px | Hero crops center |
| 700-1023px | Two-column where useful | H1 64px max | Diagrams stay fluid |
| 1024px+ | Editorial multi-column | H1 88px max | Full layout |

## Interaction Contract
- Sticky top nav anchors.
- Scroll progress bar.
- Active nav link based on visible section.

## Accessibility Contract
- Semantic `header`, `main`, `section`, `footer`.
- Sufficient color contrast.
- Anchor links have visible labels.
- Decorative CSS illustrations are hidden from assistive tech where possible.

## Media Contract
- Hero image: `assets/hero.jpg`.
- Program images: `assets/generated/market-anchor.jpg`, `assets/generated/urban-brewery-main.png`, `assets/generated/urban-brewery-triptych.png`, `assets/generated/village-hotel-main.png`, `assets/generated/village-stay.jpg`, `assets/generated/village-front-desk.jpg`, `assets/generated/village-room.jpg`, `assets/generated/smartfarm-livinglab.jpg`.
- Location infographic: `assets/generated/why-here-map-focus.jpg` is cropped from the approved Why Here image so the page copy and image-baked title/body do not duplicate each other.
- Code visuals: spatial labels, material labels, EAT loop, Village Pass route, and governance system are implemented as HTML/CSS/SVG so Korean labels remain editable and readable.
- Middle sections use section-native photos only where they improve comprehension; cluttered repeated strips and rough fragments from prior comps are excluded.
- Video: None.
- Reduced motion: Disable transition animations under `prefers-reduced-motion`.
- Fallback: CSS gradients and solid color fields.

## Verification Plan
- Structural: `npm test`.
- Functional: Navigation anchors and scroll progress by manual local browser check.
- Viewports: Desktop and mobile visual review after server starts.
- Visual comparison: Compare against approved direction, not generated text details.

## Known Deviations
- Generated comp crops are not used because their embedded composition/text was unreliable.
- Program scenes are AI-generated support images; they are suitable for proposal visualization but should be replaced with real photography or final art-directed renders for a public launch.
- The approved reference board is used as information architecture and density guidance, not as a flattened image source.

## Approval Status
- User approved expanding to the full web and deferring the Spatial Principle/EAT separation into page implementation.
