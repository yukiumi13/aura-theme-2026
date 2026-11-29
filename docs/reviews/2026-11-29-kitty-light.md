# Light terminal backgrounds and ANSI accents

This working-tree review covers the five modern light appearances. The side-by-side captures use the same Linux Kitty 0.49.2 binary, opaque backgrounds, font, geometry and fictional output. On the left, each process loaded the file from tag `v1.0.0`. On the right, it loaded the newly compiled file. The screenshots retain their native pixel values; headings and gutters were added outside each window.

[All five Kitty comparisons](2026-11-29-kitty-light/kitty-light-before-after.png) · [Three Lime Light background candidates](2026-11-29-kitty-light/lime-light-backgrounds.png)

## Canvas comparison

The user asked to remove the green cast from Lime Light. The three candidates used the same released Lime ink values so the background was the only variable. The selected `#FBFBFB` looked neutral next to `#F8F9FA` and slightly softer than `#FFFFFF`. Lime’s sidebar and tab strip now use neutral grays. Green remains visible on selection, mint actions and green-cyan hover. Aqua Light uses the same reading canvas with cooler surrounding grays; Aqua Lime Light keeps the white canvas and white active tab from its earlier review.

| Appearance | Released Kitty canvas | Revised canvas | Command green | Warning yellow | Info cyan |
| --- | --- | --- | --- | --- | --- |
| Aura Light | `#F8F9FA` | `#F8F9FA` | `#087D5C` | `#92680D` | `#137B79` |
| Aqua Light | `#F8FCFE` | `#FBFBFB` | `#1A916F` | `#9F7D31` | `#188D95` |
| Lime Light | `#FBFDFB` | `#FBFBFB` | `#258E60` | `#A08120` | `#148E7E` |
| Aqua Lime Light | `#FFFFFF` | `#FFFFFF` | `#249F75` | `#B68C2B` | `#1F999A` |
| Azure Light | `#FAFAFA` | `#FAFAFA` | `#107C41` | `#986F0B` | `#008089` |

## Accent review

Aura, Aqua and Lime previously reused the same ordinary green, yellow and cyan. Azure's normal and bright yellow were identical. Each light family now supplies its own normal and bright pairs for these three ANSI colors. Aura keeps stronger inks for its contrast target and the violet path accent. Aqua's cyan is cooler than Lime's green-cyan. Azure keeps its Fluent brand blue; its six revised terminal inks are adaptations for terminal text. In the captures, Aqua Lime Light remains the brightest of the five. Warnings run the full line in the fixture to show the difference between long text and short status labels.

All five Kitty canvases and the ordinary green, yellow and cyan were verified in captured pixels. Compared all sixteen compiled ANSI slots and the terminal canvas across VS Code, Kitty, Ghostty, Zed and OMP. Zed's light terminal now uses the reading canvas instead of inheriting the darker chrome surface. The Lime OMP success-card tint uses slightly less pigment to keep existing label contrast on the neutral canvas.

## Editor and package verification

VS Code 1.144.1 used a disposable fictional profile with Modern UI on and optional effects off. Checked the five appearances with TSX, the terminal, navigation hover and focus, tabs, the command palette, Find, a JSON diff, a split editor, notifications and Extensions. Each live canvas and each sampled workbench ANSI green matched the generated theme. The original Aqua Lime comparison also records the effect of VS Code's default terminal contrast adjustment. [Aqua Lime contrast control](2026-11-29-aqua-lime-terminal.md)

The resolved inventory includes all nine VS Code themes, 4,500 UI colors, 432 TextMate rules and 270 semantic token entries. The five light themes keep their accepted syntax rules and the four dark theme files match the baseline. All 336 tests and TypeScript checking passed. The local Kitty ZIP contains each of the five reviewed files byte for byte. [Resolved VS Code inventory](resolved-themes.html) · [Resolved Kitty inventory](resolved-kitty.html)

Ghostty, Zed and OMP were verified through generated configuration. Native captures cover Linux Kitty and VS Code; macOS compositing, the user's active desktop window, remote SSH, and third-party applications that print their own RGB colors were outside this run.
