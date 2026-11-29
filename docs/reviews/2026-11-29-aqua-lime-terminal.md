# Aqua Lime Light terminal inks

Reviewed on Linux against main `a0b8a74` and the published 1.0.0 Kitty colors. The two user screenshots showed the same neutral body ink on different backgrounds. After conversion to sRGB, the command in the shell sampled at `#007A58` on a pale blue background near `#E3EDF5`. The CLI screenshot had a white canvas, the same body ink near `#4B5860`, a blue prompt at `#4A80A7`, and status text including `#9ECE6A` and `#BB9AF7`. Those last two colors fall outside the theme’s ANSI 0–15. The screenshots do not identify the escape sequences or the active desktop opacity.

## Design decision

Paper in this appearance means a neutral white reading surface (`#FFFFFF`), with near-white chrome (`#FBFBFB`) and a slightly darker input (`#F4F4F4`). Zed's active tab now joins this white canvas. Shared-foreground hosts can take an explicit tab surface from the family; the other eight appearances retain their accepted tab treatment.

The ordinary green, yellow and cyan terminal inks mix the accepted summer syntax hues into their respective terminal inks at 128/255 opacity. Bright slots use 153/255; bright green moves toward the family's lime. This gives commands and long warnings more color while keeping them a step darker than an isolated editor token. The ordinary yellow is approximately 3.10:1 on white. Small gold text remains deliberately soft, particularly on an uncalibrated or translucent display. Blue links and red errors keep their previous ink. [Summer reference and adaptation study](2026-09-20-aqua-sampled/study.json)

| Ink | Published Kitty | New normal | New bright |
| --- | --- | --- | --- |
| Green | `#007A58` | `#249F75` | `#80AA4E` |
| Yellow | `#90620F` | `#B68C2B` | `#BE9431` |
| Cyan | `#097567` | `#1F999A` | `#23A0A4` |

## Native review

Kitty 0.49.2 rendered the same fictional shell fixture twice on opaque white. The command and warning pixels match the published and revised RGB values exactly. Body text remains neutral and the warning reads as gold. [Before](2026-11-29-aqua-lime-terminal/kitty-before.png) · [After](2026-11-29-aqua-lime-terminal/kitty-after.png)

VS Code 1.144.1 loaded the generated theme in an isolated profile with Modern UI enabled. Its workbench resolved the same ANSI green and yellow as Kitty. With the default terminal contrast setting, the interiors of the letters in PASS and NOTE sampled at `#1C805E` and `#927122`. With `terminal.integrated.minimumContrastRatio` set to 1 in a second disposable profile, they sampled at `#249F75` and `#B68C2B`. Both runs used the same terminal command. Editor strings and numbers kept their independent syntax colors. [Default contrast](2026-11-29-aqua-lime-terminal/vscode-terminal.png) · [Contrast control](2026-11-29-aqua-lime-terminal/vscode-terminal-ratio-1.png) · [VS Code terminal contrast](https://code.visualstudio.com/docs/terminal/appearance#_minimum-contrast-ratio)

The native VS Code pass also inspected TSX, the selected file, navigation hover and keyboard focus, tabs, the command palette, Find, a JSON diff, split editors, a notification and the Extensions view. The regenerated review sheet includes all 4,500 UI entries, 432 TextMate rules and 270 semantic rules. Compared with the accepted baseline, exactly six VS Code ANSI values change. The syntax rules and other eight theme files match the baseline byte for byte. [Full resolved review](resolved-themes.html)

## Port coverage

All sixteen ANSI slots match across the generated VS Code, Kitty, Ghostty, Zed and OMP palettes for Aqua Lime Light. Zed also exposes dim cyan, which follows the updated terminal info role. The Zed tab was checked in generated configuration. Ghostty, Zed, OMP, the user's Jetski session and macOS transparency were outside this native visual run. The build and tests ran locally; this review describes a working-tree revision.

| Generated file | SHA-256 |
| --- | --- |
| VS Code | `559c6f23fce1fbacb7ffa9175d76dd546f38241634f4e0ac44266a1c0b250a6b` |
| Kitty | `15abad874831f913b2255447bd93e84242632614374d9dfbb36e4038f14a03bb` |
| Ghostty | `cc630c45cb51728c41af3e36e326a0837d68987ba6e58ceeb74b5d76ddb4ec43` |
| Zed | `f69ed7586a8ff571167101744e73946af7cb36bd5ec142521e3bf9a0796ef171` |
| OMP | `8aeb486fb281e8ebd328b5aa90906ec8faf4c8a3444efcc7cfb78e0adbdf0016` |
