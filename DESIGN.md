# DESIGN.md — Ahmed Hany Portfolio ("The Atelier Codex")

## Concept Card
- **Idea:** Ahmed Hany's portfolio plays like an atmospheric AAA dark-fantasy RPG title screen and quest codex, where every commercial 3D, VFX, and advertising campaign is an expedition chapter and his career is an inspectable character sheet.
- **Metaphor:** A gilded obsidian sanctum & quest atlas (inspired by Elden Ring / The Witcher menus) — subtle drifting embers, an interactive 3D orbital astrolabe relic, compass HUD navigation, quest-log chapters, and a character stats sheet.
- **Signature:** A persistent Three.js 3D sanctum (nested rotating gilded rings + faceted obsidian core + drifting golden ash particles) synced to scroll progress, pointer parallax, and route transitions, paired with a tactile RPG HUD and an opt-in Web Audio API sound engine.
- **Emotion:** Quiet authority, awe, and craft — monumental dark-fantasy atmosphere where Ahmed's vibrant commercial 3D/advertising art glows like illuminated relics.
- **Motion verb:** "Forge & lock" — weighty `expo.out` entrances, crisp corner-bracket target locks on hover, and continuous slow orbital drift at rest.
- **Screenshot:** The opening frame: monumental engraved "AHMED HANY" title framed by subtle HUD corner telemetry (`CAIRO · 30.04°N`, audio toggle, quest compass), the 3D gilded obsidian relic breathing behind it, and a clean "ENTER CODEX / EXPLORE QUESTS" action.

## Art Direction System
### Palette
| Role | Token | Value | Usage |
|---|---|---|---|
| Ground | `--ground` | `#09090B` | Obsidian page void |
| Surface | `--surface` | `#121110` | Cards, panels, HUD bars |
| Surface Raised | `--surface-raised` | `#1B1916` | Hover panels, active tabs |
| Ink | `--ink` | `#F2ECE1` | Primary warm ivory text |
| Muted | `--muted` | `#A69D8E` | Secondary descriptions, metadata (AA compliant) |
| Line | `--line` | `rgba(212, 168, 83, 0.2)` | Tarnished gold hairlines & HUD brackets |
| Accent | `--accent` | `#D4A853` | Grace Gold — active states, gilded locks, key runes |
| Accent Bright | `--accent-bright` | `#F2CE82` | Specular gold highlights |
| Curtain | `--curtain` | `#060607` | Route transition veil |

### Typography
- **Display (`--font-display`):** `Cinzel` (500, 600, 700) — engraved RPG chapter titles & hero wordmark.
- **Body (`--font-body`):** `Plus Jakarta Sans` (400, 500, 600) — clean, legible descriptions & UI labels.
- **Mono (`--font-mono`):** `JetBrains Mono` (400, 500) — tabular numerals for Behance metrics, coordinates, years, and tool loadouts.

### Motion Language
- **Single Clock:** GSAP ticker drives Lenis smooth scroll, ScrollTrigger, and the Three.js render loop.
- **Easing:** `power3.out` / `expo.out` for entrances and locks; `power2.inOut` for veil transitions.
- **Hover Language:** Primary targets (Quest cards, CTA buttons, nav links) animate gilded corner brackets, subtle inner label shift, and optional Web Audio chime (when sound is enabled by the user). Utility links use subtle color shift.
- **Idle State:** The 3D obsidian relic and golden embers continuously orbit and drift at rest (paused when off-tab or under `prefers-reduced-motion: reduce`).
- **Reduced Motion:** Disables Lenis smooth scroll, pauses 3D animation to a crisp static render, bypasses loader theatrics, and shows all content immediately.

### Pages & Structure
1. **`/` (Sanctum / Home):**
   - Optional brief AAA Title Intro overlay ("PRESS START" / auto-proceed or instant click/Enter, < 2s) that parts into the live Hero.
   - **Hero:** Full-viewport 3D Sanctum + Monumental Title + Live Availability Pill + Primary CTA ("Enter Quest Board") + Secondary CTA ("Character Sheet").
   - **Featured Quests (8 Flagship Case Studies):** Asymmetric RPG Quest Board with category filters (`All`, `3D & CGI`, `Advertising`, `Key Visuals`) and interactive 3D-tilt cards linking to dedicated `/work/[slug]` pages.
   - **Personal Realms & Fan-Art Vault:** Highlighting Ahmed's iconic gaming & sci-fi artworks (Elden Ring, God of War Ragnarok, PS5-VR2, Ronin of the Divine Wind, Blade Runner 2049, Islamic Golden Age) + link to all 36 Behance projects.
   - **Guild Summon (Contact Finale):** Direct email, phone, Behance, LinkedIn, ArtStation, Instagram, and Resume links.
2. **`/work/[slug]` (Quest Codex / Case Study):**
   - Full campaign breakdown: hero visual, quest metadata (Year, Role, Client/Context, Tools Loadout, Creative Fields, Ads of the World / Behance external link), high-resolution gallery, and "Next Quest" warp footer.
3. **`/about` (Character Sheet):**
   - RPG Character Profile: Portrait, Class (`Visual Artist · 3D Generalist · Retoucher`), Realm (`Cairo, Egypt`), live-sourced Behance Stats (`12,238 Views`, `1,011 Appreciations`, `300 Followers`, `36 Quests`), Equipped Tool Loadout (`Blender 3D / Cycles`, `Adobe Photoshop`, `Nuke`, `Illustrator`, `Lightroom`, `Premiere Pro`), Guild History (Full LinkedIn timeline from Alpha Media & Blue Advertising Agency back to 2021), Education (Helwan University), and Summon / Resume actions.
4. **`/404` (Uncharted Realm):**
   - Designed RPG "You Have Strayed Beyond the Map" screen with return portal.
