# Asset Manifest

## Project
Parkment Gwangju one-scroll web proposal.

## Global Asset Rules
- Product consistency: Parkment Gwangju is presented as a cultural urban regeneration platform, not a generic real-estate project.
- Model consistency: Use human-scale local market, brewery, pyeongsang, and stay imagery when available.
- Color and material consistency: Soft ivory, deep ink, civic blue, clay red, rice gold, muted green, and night black blue.
- Desktop/mobile policy: Hero image uses responsive cropping; diagrams and text are implemented as code and reflow on mobile.
- Loading policy: Hero image loads eagerly; other images load lazily.

## Assets
| ID | Section | File | Size | Aspect ratio | Role | Baked UI | Code overlay | Crop policy | Focal point | Priority | Fallback | Risk |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| hero | Hero | `assets/hero.jpg` | 2752x1536 | 1.79 | Atmospheric hero image | No required text | Yes | Cover desktop, center-right mobile | ACC night plaza and skyline | High | dark gradient | Must not add ACC pin label |
| why-here-map-focus | Location | `assets/generated/why-here-map-focus.jpg` | 1180x941 | 1.25 | Cropped location map from approved Why Here infographic | Korean labels baked into map nodes | No | Contain at native ratio in web figure | Dongmyeong-dong hub and four surrounding anchors | High | original Why Here infographic | Left baked title/body are intentionally excluded because page copy repeats them |
| spatial-principle-board | Spatial Principle | `assets/generated/spatial-principle-board.png` | 1983x793 | 2.50 | Architectural section and material board | No readable text | Yes | Full width within spatial visual card | Street-to-building section, material palette, principle diagrams | High | CSS architectural diagram | Web-rendered labels must carry Korean copy |
| market-anchor | EAT | `assets/generated/market-anchor.jpg` | 1586x992 | 1.60 | Local anchor market and shared kitchen scene | No text | No | Cover inside fixed-rhythm media frame | Chefs, vendors, produce, open arcade | Medium | warm ivory block | AI-generated people/details require final human taste review |
| urban-brewery-main | PLAY | `assets/generated/urban-brewery-main.png` | 1774x887 | 2.00 | Main urban microbrewery and pyeongsang scene | No text | No | Cover inside fixed-rhythm media frame | Glass brewery, tanks, alley terrace, evening glow | High | night color block | AI-generated people/details require final human taste review |
| urban-brewery-triptych | PLAY | `assets/generated/urban-brewery-triptych.png` | 2172x724 | 3.00 | Three coordinated brewery detail images | No text | No | Full-width triptych strip | Tanks, tasting/class, outdoor pyeongsang | High | night color block | AI-generated people/details require final human taste review |
| village-hotel-main | SLEEP | `assets/generated/village-hotel-main.png` | 1672x941 | 1.78 | Main distributed village hotel courtyard | No text | No | Wide banner crop in sleep section | Common front desk, alley rooms, courtyard path | High | muted green block | AI-generated architecture details require final human taste review |
| village-front-desk | SLEEP | `assets/generated/village-front-desk.jpg` | 1122x1402 | 0.80 | Distributed hotel front desk | No text | No | Cover in portrait gallery card | Warm reception desk and signage | Medium | muted green block | AI-generated signage/details require final human taste review |
| village-room | SLEEP | `assets/generated/village-room.jpg` | 1122x1402 | 0.80 | Renovated village hotel guest room | No text | No | Cover in portrait gallery card | Warm room, wood, quiet lighting | Medium | muted green block | AI-generated interior details require final human taste review |
| village-stay | SLEEP | `assets/generated/village-stay.jpg` | 1586x992 | 1.60 | Supporting distributed village hotel gallery image | No text | No | Cover in gallery card | Renovated old house courtyard | Medium | muted green block | AI-generated architecture details require final human taste review |
| smartfarm-livinglab | Policy | `assets/generated/smartfarm-livinglab.jpg` | 1587x991 | 1.60 | Urban food and smart-farm living lab | No text | No | Cover in policy media frame | Smart-farm racks, shared kitchen, collaboration | Low | ivory block | AI-generated people/details require final human taste review |

## Code-Rendered Visuals
| Section | Visual | Implementation | Reason |
|---|---|---|---|
| Spatial Principle | Street-to-market board overlays | HTML/CSS over generated image | Keep Korean labels readable over the generated architectural board |
| EAT | Operating loop | HTML/CSS/SVG icons | Keep process copy editable and legible |
| PLAY | Time-based brewery culture timeline | HTML/CSS/SVG icons | Avoid repeated photo strips while explaining day-to-night use |
| Village Pass | Daily route | HTML/CSS/SVG icons | Explain movement without another map image |
| Governance | Public/operator/local/revenue system | HTML/CSS/SVG icons | Clarify business structure without baked text |

## Asset Risks
- Generated design comps and their rough crops are not used as final page assets.
- The new program images are AI-generated supporting visuals. They should be replaced with real photography or locally art-directed renders if this becomes a client-facing final deliverable.
