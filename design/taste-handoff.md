# Taste Handoff

## Page Type
One-scroll image-first web proposal for Parkment Gwangju.

## Core Design Language
Cultural urban editorial: large atmospheric photography, strong Korean typography, calm grids, restrained color, architectural diagrams, and readable proposal modules.

## Target Emotion
The page should feel civic, alive, grounded, and investable.

## Audience and Conversion Goal
Audience includes public decision-makers, private operators, local partners, and portfolio viewers. The conversion goal is belief: viewers should understand why ACC-Dongmyeong is the right place, how EAT / PLAY / SLEEP works, and why the model can operate beyond a one-off regeneration event.

## Design Dials
- DESIGN_VARIANCE: 8/10
- MOTION_INTENSITY: 5/10
- VISUAL_DENSITY: 7/10

## Concept Spine
From the ACC nightscape, the viewer moves through the reason for the site, the spatial principle, the EAT / PLAY / SLEEP experience economy, and the operating model that makes it sustainable.

## Global Composition Rules
1. Use full-width bands and unframed layouts; avoid page sections that look like stacked floating cards.
2. Soft ivory sections act as reading zones; muted color fields can support local programs but should never overpower the text.
3. Each major section needs a distinct visual metaphor: context map, spatial stack, large program photograph, itinerary, operating stack, roadmap.
4. Keep Korean text editable in implementation; use JPG comps to lock mood, hierarchy, and visual density.
5. Use Korean as the main language. English can support system labels such as EAT / PLAY / SLEEP, but should not lead the main message.

## Section Plan
| Order | Section | Visual metaphor | Intensity | Image-first requirement | Code-later requirement |
|---:|---|---|---:|---|---|
| 1 | Hero | ACC night anchor | 10 | Full-bleed city image and warm public glow | Title, subtitle, minimal nav |
| 2 | Why Now | Paradigm shift | 5 | Subtle background texture | Timeline and short copy |
| 3 | Why Here | Cultural-local node map | 8 | Map/air-photo inspired visual | Labels, sources, callouts |
| 4 | Core System | Beige map with shadowed district context | 6 | Simple map field, three nodes, 2-3 photo insets, soft route lines | Editable Korean title, callouts, and short descriptions |
| 5 | Masterplan | Porous platform axon | 8 | Architectural layered diagram | Legend and annotations |
| 6 | EAT | Brick-toned local market band | 8 | Market/shared kitchen collage with restraint | Flow labels and program copy |
| 7 | PLAY | Navy/amber brewery night band | 9 | Brewery/pyeongsang atmosphere | Timeline and program states |
| 8 | SLEEP | Green courtyard stay band | 7 | Alley/stay mood and route network | Room type descriptions |
| 9 | Village Pass | Night economy path | 8 | Route-light graphic | Partner categories and benefits |
| 10 | Governance | Operating/revenue stack | 5 | Minimal business diagram | Exact business model copy |
| 11 | Policy | Partnership ecosystem | 5 | Clean node system | Policy/program labels |
| 12 | Roadmap | Phased activation | 6 | Timeline field | Phase details |
| 13 | Closing | Return to night city | 9 | Emotional city image | Final statement |

## Typography Rules
Use S-Core Dream for Korean and Pretendard for English. Korean is the main language. Compact English labels are allowed only as secondary system tags. Use stronger hierarchy in colored experience sections: oversized Korean headline, clear program titles, medium-weight verb phrases, and smaller body copy. Avoid decorative long-form typography and English-first main messaging.

## Color and Material Rules
Primary palette: `#F6F1E8`, `#181818`, `#234E5F`, `#A94A35`, `#D99A3D`, `#5D7457`, `#071923`. Use no more than one accent color per viewport. Materials should imply warm paper, concrete, brick, wood, stainless steel, and warm night photography.

## Image Generation Requirements
- Maintain: ACC night atmosphere, warm lantern glow, local human scale, city regeneration credibility.
- Leave clear space for: Korean headlines, explanatory callouts, source notes, and navigation.
- Do not bake: Long paragraphs, final source labels, exact metrics, buttons, or accessibility-critical text. Avoid baking long Korean text into generated images.
- Web aspect strategy: Generate horizontal section comps first, optimized for desktop one-scroll sections.
- Mobile strategy: After direction approval, generate mobile-specific crops only for hero, core system, and Village Pass if needed.

## Approved Reference Principles
- Use the provided ACC hero image as the emotional anchor.
- Use EAT / PLAY / SLEEP as the organizing system.
- Use infographics heavily, but keep map-based sections calm and sparse.
- Use warm-paper sections for business and governance clarity.

## Explicitly Avoid
- Corporate blue-only policy-page mood.
- Generic portfolio template composition.
- Repetitive bento grids.
- In-image long Korean body copy.
- Overly dreamy, non-specific AI city imagery.
- Overcrowded map collages where every idea competes at once.
- Old public urban-planning report mood.
- Diagonal/wavy section cuts.
- Repeating the same map as a background.
- Loud sticker-heavy identity treatment.
- Small, dense text blocks that make the page unreadable.

## Representative Comp Set
- Hero: Full-bleed ACC night image with proposal title and small strategic labels.
- Core section: Beige shadow-map infographic connecting "광주 아시아 문화전당", Dongmyeong, market, brewery, pyeongsang, and village hotel with sparse nodes and a few supporting photos.
- Hero: Do not show the right-side "ACC 문화전당" map marker/pin overlay.
- Quiet section: Governance / revenue stack on warm-paper background with restrained accents.

## Approval Status
- Gate 1: Approved by user direction to proceed with JPG comps before code.
- Gate 2: Pending representative JPG review.
