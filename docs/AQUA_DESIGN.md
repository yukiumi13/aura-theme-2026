# Aura Aqua: design assessment and paired variants

## 0.9.4 development update

The accepted 0.9.3 appearance is now compiled from explicit effect roles.
Claim-all buttons use `ui.action.enhancement` for normal, hover and focus states;
the level-marker treatment uses `ui.badge.emphasis` for vertical cyan/green
fill, white edge, soft glow and label shadow. Reference anchors live in source,
opacity and fill relationships in roles, and native selectors/geometry in the
VS Code port. Aqua Lime inherits these UI roles. The separate Lime pair and
dark appearances retain their existing behavior.

The numeric marker adapts regional screenshot samples `#50F5E2` and `#75F79E`,
with the existing `#64EBAF` mint between them. These are sampled pixels rather
than asserted original design tokens. The smaller native badge uses a bounded
halo; it does not reproduce the rabbit artwork or enlarge the navigation.

The generated review now includes the optional CSS and its plain-color
fallback. Existing theme JSON values and the accepted default enhancement
appearance are preserved. Sections below record earlier design stages.

## 0.9.1 development update

The user removed tabs from the enhancement scope after reviewing the first
preview. Gradients and focus glow now apply only to primary buttons. Tab
background and text/action color overrides have been removed completely;
native theme styling and VS Code typography apply. The enhancement does not
set font weight. The inspected desktop's Modern UI stylesheet supplies
semibold tab and pane-title typography independently of Aura.

## 0.9.0 development update

The current direction replaces Aqua Light's continuous citrus edges with white
button borders, mint selected accents and a neutral title divider. Aqua Lime
Light shares this UI; its separately accepted syntax remains unchanged. Aqua
Dark and the separate Lime pair retain their existing treatment.

An optional, default-off desktop enhancement adds static mint/cyan gradients to
primary buttons and a white-tinted gradient to the active editor tab. The
claim-all reference informs buttons; the level-10 glow is adapted only as a
small keyboard-focus glow. There are no animated effects or changes to reading
surfaces. CSS uses the resolved theme's button, badge, foreground and focus
variables; white layers and a bounded translucent glow provide the extra light.

This requires the separate Custom CSS and JS Loader. The extension's setting
controls preparation and reapplication, verifies the installed payload, and
does not claim live rendering merely from a preference value. See the shipped
README for setup and installation-wide limitations, and the
[native design review](reviews/2026-09-29-aqua-gradients.md) for evidence.

## 0.7.0 update

Aqua retains its original cold-white light surfaces, Aura Dark foundation,
cyan active tabs, and syntax. Actions and Remote/SSH use cyan `#12DADD` with
slightly deeper cyan hover `#0FC9CE`. Mint `#64EBAF` is reserved for badges;
pale citrus `#E4EF82` marks selected edges and button borders. Aqua Light
adds a subtle title divider `#DCEAB0`.

Activity icons must work on two surfaces: VS Code reuses
`activityBar.foreground` for unchecked hover/focus as well as selected icons.
Light therefore uses slate icons on its pale rail and cyan active fill.
Dark uses cyan icons on the dark rail and a restrained cyan-tinted active
surface `#13282D`. The top activity bar follows the same rule. Editor tabs
and action labels keep their existing white/light or ink/dark treatment.

The green-accented summer prototype is a separate [Lime pair](LIME_DESIGN.md),
with its own selections and mint navigation. The sections below document the
earlier Aqua design and the reasoning retained by the current version.

The supplied screenshot's cyan and Aura mint can form a coherent analogous palette. The cyan is cooler and more synthetic; mint is greener and softer. Their closeness is useful for cohesion, but makes them a weak pair for distinguishing unrelated meanings by hue alone. Meaning should also come from placement, lightness, labels, and icons.

## What was measured

`docs/aqua-color-sampling.json` records source-image SHA-256, dimensions, color metadata, crop rectangles, and raw pixel counts. The reference is a 654 × 1098 RGBA PNG with an sRGB metadata chunk and gamma 0.45455; it has no embedded ICC profile. The sampler does not resize, quantize, or convert the image's color profile.

| Region | Frequent stored RGB values |
| --- | --- |
| Purchase button | `#12DADD`, `#11DADD`, `#13DADD` |
| Task button | `#0CDADD` through `#11DADD` |
| Progress bar | `#1ADBDE`, `#1BDBDE` |
| Paper | `#F8FCFE` |

`#12DADD` is the most common color within the recorded vivid-cyan filter (1,869 pixels), so it is used as a representative anchor. It is not claimed to be the original game's design token. Crop placement is a visual choice; color counts are direct measurements. Neighboring values can come from gradients, anti-aliasing, or earlier image processing. With Pillow available, reproduce the report with:

```sh
python scripts/sample-image-palette.py /path/to/reference.png --output /tmp/aqua-sampling.json
```

The anchor's HSV hue is approximately 180.9°, versus Aura mint's 159.9°. These are adjacent hues, not a complementary pair. White text on the sampled aqua has about 1.74:1 contrast. Aqua Light intentionally uses that white-on-aqua pairing for its high-emphasis controls to preserve the reference's airy Aura character. This sacrifices small-label legibility; ordinary text stays on pale surfaces. Aqua Dark retains dark text on aqua. The reference's artwork is not copied into the themes.

## Adopted interaction language for the default themes

Aqua is a distinct **interaction response** color. The light default keeps mint-filled normal actions, then uses the sampled aqua for hover with the same dark text. Dark themes use aqua for action/Remote hover and the UI hover/emphasis roles that previously borrowed mint. Ordinary light hover labels remain neutral, and light links/focus remain purple.

`semantic.interaction.accent` is independent of `brand.mint`, syntax, and success status. Dark normal action fills use the family accent so their dark labels remain readable before hover; compact status hover stays neutral. Existing TextMate, semantic syntax, and ANSI colors are unchanged.

## Implemented variant language

The appearances share an interaction language, with different palette foundations. Aqua Light uses its independently tuned ink colors on the sampled cold paper. Since v0.6.1, Aqua Dark derives its surfaces, foregrounds, syntax, and terminal colors directly from Aura Dark. This prevents the dark appearance from drifting into a blue-green inversion of the light reference.

The VS Code extension offers **Aura Aqua Light** and **Aura Aqua Dark**, with shared aqua actions, neutral interaction labels, and explicit status meanings. Their previous selection IDs remain stable.

| Meaning | Aqua Light | Aqua Dark |
| --- | --- | --- |
| Filled actions, active tabs, activity items, badges, Remote/SSH | `#12DADD` with white text | `#12DADD` with Aura ink `#09080D` text |
| UI links / hover | Soft blue `#4A80A7` / `#39749D` | Aqua `#12DADD` / `#76E9EC` |
| Types / constants | Soft blue `#4A80A7` | Aura purple `#A277FF` |
| Information icons | Soft blue `#4A80A7` | Aqua `#12DADD` |
| Control flow and operators | Soft violet `#8669BA` | Aura lavender `#C4B5FD` |
| Function calls / properties | Orchid `#A36CAF` / rose `#AD6B91` | Aura lavender `#D49DFF` / pink `#F694FF` |
| Numbers | Muted amber `#9C7954` | Aura amber `#FFCA85` |
| Strings / success | Readable Aura mint ink | Original Aura mint |
| Canvas | Neutral reading surface `#FBFBFB` | Aura Dark ink `#09080D` |
| Sidebar | Designed `#F5F6F7` | Aura Dark sidebar `#0A090F` |
| Ordinary hover | Neutral surface and foreground | Neutral surface and foreground |

Only the aqua anchor and cold-paper background are direct reference samples. Aqua Light's supporting colors and both appearances' aqua selection tints are design choices. Aqua Dark's base and syntax come from the existing Aura Dark source palette. White on vivid aqua is reserved for active light UI elements; Aqua Dark uses its near-black ink for the same controls.

## Visual quality review

The v0.5.0 pair made aqua feel incidental. Later revisions gave it a clearer interaction identity, but the lifted blue-green dark surfaces and brighter syntax drifted away from Aura Dark. The v0.6.1 correction restores Aura's foundations and evaluates these relationships:

- **Identity and color distribution:** aqua is visible in active tabs, activity items, progress, badges, and actions. It is concentrated in meaningful locations rather than tinting every surface or label.
- **Hierarchy:** the editor stays the largest calm surface; selected navigation has a solid aqua fill, floating surfaces remain distinct, and secondary content stays neutral. Unfocused groups lose the strong active fill.
- **Color purity:** Aqua Dark directly inherits Aura's near-black violet canvas and surface ramp. Aqua stays concentrated in interaction roles. Aqua Light retains its near-white surfaces and soft ink colors.
- **Interaction clarity:** buttons brighten on hover; ordinary rows use neutral opaque hover. Active foreground/background pairs are explicit. Graphic aqua accents are separate from readable light links and keyboard focus.
- **Reading quality:** check syntax and UI on their actual backgrounds, including selected, hovered, unfocused, and layered diff states. Aqua Light accepts a 3:1 design floor for ordinary colored text and deliberately exempts white text on vivid aqua. Aqua Dark uses 4.5:1 for primary text and 3:1 for its inherited subdued comments and dim terminal text. The latter is a visual design tradeoff, not a WCAG normal-text conformance claim.

VS Code's tab hover rules exclude selected tabs, so a selected aqua tab keeps its fill during hover. No custom CSS is installed into VS Code. The v0.6.1 correction changes only Aqua Dark's generated theme; the other five shipped themes retain their existing colors.

## Implementation and validation

- `source/aqua.ts` owns the aqua interaction colors, light palette, and selection tints. Aqua Dark references `auraBase2026`, `auraSemantic2026`, and `auraDefaultFamily` instead of keeping separate background and syntax literals. Original Aura mint remains a separate brand anchor.
- `createAuraPalette` consumes independent action and interaction semantics. Default hover uses the interaction accent, and custom Aqua action fills keep their own hover treatment.
- `create-aura-syntax.ts` owns the shared syntax mapping. `create-aqua-roles.ts` applies the light ink palette or the inherited Aura Dark syntax, retains Aura Dark's terminal/ANSI roles, and adds Aqua interactions, neutral hover, readable hints/inactive labels, restrained selections, and bounded diff tints. Compatibility aliases follow the structured roles.
- The same VS Code template generates all themes. The two new appearances are registered separately from legacy dark-only families, so other ports do not accidentally receive light metadata.
- Tests render the actual template, check manifest/output agreement, composite selections and diff layers, verify contrast for explicit syntax and interaction pairs, check agreement between TextMate and semantic highlighting, and confirm status colors are independent of ANSI overrides. A regression check compares Aqua Dark's semantic syntax, core surfaces, and terminal colors with Aura Dark. ANSI black remains a dark TUI background slot; dim text keeps Aura's subdued hierarchy.

## Real VS Code previews

### Modern UI activity states (0.7.0)

VS Code's experimental Modern UI exposes independent selected and hovered
activity icon colors. Aqua Light uses white on cyan for selection and slate
`#394952` on pale cyan `#E8F4F5` for unchecked hover. The classic activity
foreground stays slate for unchecked keyboard focus and the traditional UI.
Aqua Dark keeps cyan icons on the `#13282D` selected surface, with a neutral
`#1B1724` hover surface. Reading surfaces and syntax are unchanged.

The stored classic and Modern UI selected backgrounds agree because VS Code
1.138 can apply its later classic background rule over the Modern UI rule.
See the [native interaction review](reviews/2026-09-19-modern-activity-review.md)
for actual hover and selection evidence.

These screenshots use a fictional sample workspace in an isolated, unsigned-in profile. Older illustrative PNGs in the assets directory are historical and do not represent the current Aqua Dark palette.

![Aura Aqua Light in VS Code](assets/aura-2026-aqua-light-vscode.jpg)

![Aura Aqua Dark in VS Code](assets/aura-2026-aqua-dark-vscode.jpg)
