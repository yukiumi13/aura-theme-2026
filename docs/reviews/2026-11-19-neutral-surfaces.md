# Neutral reading surfaces: design diagnosis and proposal

Date: 2026-11-19. Status: exploratory proposal; no shipped color changes and no
owner approval of a replacement palette is implied.

## Evidence and source boundary

The user reports that persistent colored editor backgrounds feel less clean
over long use, and prefers the supplied Aura-like editor and white Orca terminal
examples. Treat this as feedback about this working environment, not a claim
that colorful interfaces are universally inferior or identifiable as AI output.

Fetched `origin` successfully. Latest `origin/main` is
`6f076a2e16c78889d9b688b098bb22f103a7521e`, with VS Code package version 0.9.8.
The current branch remains `codex/aqua-gradient-enhancement` at `b6c8ed2`.
It is seven commits behind main. A normal fast-forward with autostash disabled
aborted because tracked local edits and untracked files would be overwritten.
The initial and post-attempt porcelain status listings were identical. No
stash, cleanup, reset, branch switch, commit, or source edits were performed.

Decoded every latest committed shipped theme's `colors`, `tokenColors`, and
`semanticTokenColors`: nine themes, 4,500 explicit UI values, 432 ordered
TextMate rules, and 270 semantic entries. All nine local generated theme
payloads have the same three configuration sections as latest main. Thus the
color diagnosis also applies to the current generated files, although the
working tree's source and package metadata are not fully synchronized.

To preserve earlier modified review sheets, extracted the latest committed
VS Code package and review scripts into `/tmp/aura-neutral-review-20261119`,
then ran `node scripts/review-vscode-themes.js` from that snapshot. The complete
[resolved review sheet](2026-11-19-neutral-surfaces/resolved-themes.html),
[machine-readable inventory](2026-11-19-neutral-surfaces/resolved-themes.json),
and [payload hashes](2026-11-19-neutral-surfaces/provenance.json) are retained
under this review's directory. This was a review of committed generated output;
the dirty source checkout was not rebuilt.

## Observed colors

These screenshot samples are stored RGB pixel values, not measurements of the
physical display or claims about a color-managed rendering pipeline. Sampling
used Pillow without resizing or editing the screenshots. Source hashes appear
in the provenance file; personal screenshot content is not copied into this
review's public artifacts.

| Evidence | Reading surface | Supporting surface |
| --- | --- | --- |
| User image 1, most frequent values in sampled regions | `#F8F9FA` | Sidebar `#F0F2F5` |
| User image 2, empty terminal crop | `#FFFFFF` | Codex input region predominantly `#F4F4F4`; file-tree empty region `#F6F8FA` |
| Aura Light, resolved configuration | `editor.background` / `terminal.background`: `#F8F9FA` | `sideBar.background`: `#F0F2F5` |
| Aqua Light and Aqua Lime Light | `editor.background` / `terminal.background`: `#F8FCFE` | `sideBar.background`: `#F5F9FB`; tabs `#EFF5F8` |
| Separate Lime Light | `editor.background` / `terminal.background`: `#FBFDFB` | `sideBar.background`: `#F5F9F3`; tabs `#F1F6ED` |
| Azure Light | `editor.background` / `terminal.background`: `#FAFAFA` | `sideBar.background`: `#F5F5F5` |

Image 1's background values agree with Aura Light; the screenshot alone does
not establish its active theme ID or whether overrides are present. Its
preferred reading surface is slightly cool off-white, not pure white.
Also, Aqua Lime Light shares Aqua's blue-white UI foundation; it is not the
separate green-white Lime Light appearance.

## Design findings

**Design adjustment: surface neutrality.** The strongest hypothesis is a
preference for near-neutral reading surfaces and a clearer division between
content and interface. Persistent hue in the editor, terminal, sidebar, tabs,
line highlights, borders, and selection can make the whole application feel
tinted even when each individual swatch is pale. This is a visual judgment
from configuration and supplied screenshots, not an experimentally established
fatigue effect. No token-count-to-screen-area inference is made.

**Design adjustment: persistent accent area.** Aqua's current
`tab.activeBackground` / `modernEditorTab.activeBackground` is `#12DADD`, and
the active text is `#FFFFFF` in light appearances. A proposal can keep the
active tab on the reading surface, distinguish it with text and a restrained
existing accent, and reserve vivid fills for primary actions and compact
status indicators. This changes accent placement and area, not the reference's
sampled cyan/mint/citrus hues. Do not increase border saturation to compensate
for Modern UI hiding a legacy border.

**Design adjustment: coherent surface ramp.** A pure white editor with a
slightly darker neutral sidebar and input surface could recreate the useful
relationship in the Orca example. An achromatic `#FAFAFA` reading surface is a
second candidate. Neither is inherently superior to the already near-neutral
Aura Light ramp. A white editor alone does not settle input, floating widget,
terminal, panel, or unfocused-group hierarchy.

**Accepted choices retained in the proposal.** Keep cyan actions/navigation,
mint badges, small isolated citrus details, the user's soft syntax character,
and deliberately white-on-color light controls. Existing Modern UI activity
selection uses white on cyan/mint, while unchecked hover uses slate on pale
cyan/green; the classic foreground fallback supports focus and older UI.
The concept does not change those activity-state tokens. Keep Aura Dark's
foundation and judge Azure against its Fluent source independently.

**Syntax and ANSI review.** Reviewed all ordered scopes, including TS/TSX
components, CSS selectors/properties, JSON/TOML booleans and keys, Markdown
headings/raw text/links, regex escapes, invalid tokens, and terminal slots.
Aqua Lime's `#35BDCC` types/constants, `#47C491` strings/components,
`#DCB547` numbers, and `#A9CD6E` CSS selectors are retained as the comparison's
starting point. Changing syntax at the same time would obscure the background
comparison. UI success remains independent of bright ANSI green. The local
configuration review is not proof of Typst grammar behavior in image 1.

**Transparency and state review.** Read the resolved normal, hover, selected,
focused, unfocused, disabled, notification, remote, find, and diff tokens.
For example, Aqua's `editor.selectionBackground: #277D8716` composites over
`#F8FCFE` to approximately `#E6F1F4`; its selected list uses `#277D871C`,
inactive list selection is `#DDF6F7`, and current-line highlight is `#F0FAFB`.
Lime uses `#568E6916`, `#E8F5D6`, and `#F3F9EB` in those respective roles.
Inserted line/text overlays are `#006B4D08` and `#006B4D0D` in these light
themes. A future surface change must inspect the actual stacked diff and
selection result, including foregrounds, rather than compare raw alpha chips.

**Coverage gap: omitted tokens.** All nine themes omit, among others,
`editorBracketHighlight.foreground1`, `minimap.background`,
`debugToolBar.background`, `symbolIcon.functionForeground`, and
`editorUnicodeHighlight.background`. There is no explicit theme `include`;
runtime defaults and settings determine their eventual behavior. Do not
assume those defaults match a proposed neutral ramp. In particular the
TextMate `brackethighlighter.*` rules do not configure built-in bracket-pair
colorization. Inspect actual defaults in the target VS Code version during
implementation.

## Proposed comparison and decision boundary

The [interactive surface comparison](2026-11-19-neutral-surfaces/surface-comparison.html)
holds fictional code, layout, and Aqua Lime syntax colors constant. It offers
the existing Aura, Aqua, and Lime surface ramps plus pure white and achromatic
gray proposals, and a separate toggle for the filled cyan active tab.
It is an illustration of the sampled/resolved surfaces, not a VS Code
screenshot or a complete rendering of any shipped theme. Its initial state is
the pure-white proposal with a subdued tab. Existing-ramp selections compare
only those surfaces; they do not substitute the other families' syntax.

Inspected the initial illustration in headless Chrome. Browser interaction
checks confirmed the five palette selections update the rendered editor and
sidebar to their documented RGB values, and the filled-tab toggle changes the
tab to `#12DADD` / `#FFFFFF`. The standalone wrapper had no horizontal overflow
in the sampled desktop and narrow-frame layouts. The resize probes did not
synchronize every frame to its requested outer viewport width, so they do not
establish exact 320-pixel coverage. These checks cover the illustration's
rendering and controls, not native editor interactions.

Suggested sequence: compare pure-white versus neutral-gray versus current
surfaces first; then assess filled-tab area; only then consider whether syntax
needs changes. If the owner chooses a direction, implement through
`source -> semantic/roles -> template variables -> port templates`, and run the
full design workflow for that implementation. No release or personal settings
change is authorized by this proposal.

External structural references, consulted on this date:

- [VS Code Light Modern source](https://github.com/microsoft/vscode/blob/main/extensions/theme-defaults/themes/light_modern.json): white editor, neutral sidebar and tab strip, distinct accent roles. Use the structure as a reference, not its entire syntax palette.
- [Material color roles](https://m3.material.io/styles/color/the-color-system): surface and container roles provide background hierarchy separately from accent roles. Material's tonal surfaces are also evidence that tint is a legitimate design choice, not inherently a defect.
- [Apple color guidance](https://developer.apple.com/design/human-interface-guidelines/color): consistent semantic use of color; its glass-specific restraint recommendations are context-specific, not a universal editor requirement.

## Review conclusion

The evidence supports exploring a neutral reading foundation with localized
Aqua identity. It does not establish that only pure white is clean, that
colored backgrounds are universally poor, or that a new palette has passed
native usability review. No verified theme regression was fixed and no
shipped theme was changed. New delivered artifacts are this diagnosis, the
complete latest-payload inventory, and the controlled surface illustration.

Configuration coverage includes all nine themes, every explicit UI/syntax/
semantic value, ANSI slots, alpha values, state pairs, and selected omissions.
Fresh native VS Code coverage is absent: Modern UI activation, activity hover
and keyboard focus, notification controls, language grammar precedence,
layered diff readability, and sustained-use comfort remain unverified.
