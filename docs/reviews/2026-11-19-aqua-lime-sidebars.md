# Aqua Lime Light sidebar revision

The 0.9.9 paper preview made the editor white. With both sidebars open, its two persistent gray panels still framed the page quite strongly. In 0.9.10 both sidebars move to a near-white surface. The tab strip, title bar and activity rail retain a slightly deeper cool gray. [Switch between real VS Code captures](2026-11-19-aqua-lime-sidebars/compare.html).

| Surface | Paper preview 0.9.9 | Local preview 0.9.10 |
| --- | --- | --- |
| Editor and terminal | #FFFFFF | #FFFFFF |
| Explorer, secondary sidebar and panel | #F5F5F5 | #FAFBFC |
| Title bar and activity rail | #F5F5F5 | #F6F8FA |
| Tab strip and inactive tabs | #F0F0F0 | #F6F8FA |
| Structural dividers | #DFDFDF | #E5E5E5 |
| Input fill and border | #F4F4F4 / #DFDFDF | #F4F4F4 / #DFDFDF |

**Design references.** GitHub Primer pairs a white default surface with a muted #F6F8FA surface. This is also the color previously sampled from the owner's Orca file tree. VS Code Light Modern uses #F8F8F8 for the sidebar and inactive tabs, white for the active tab, and #E5E5E5 structural dividers. Here the muted color is concentrated on narrow controls. The #FAFBFC panel is an adaptation selected in a desktop comparison. The cyan navigation and mint badges still follow the summer reference. [Primer colors](https://primer.style/product/primitives/color/) · [Microsoft Light Modern source](https://github.com/microsoft/vscode/blob/main/extensions/theme-defaults/themes/light_modern.json).

**Desktop comparison.** With the same fictional TSX document, layout and window size, we tried the Primer muted color on the Explorer and a white background override on the secondary sidebar. Both panels rendered #F6F8FA. VS Code's secondary sidebar reads the primary sidebar background. A second trial with #FAFBFC gave both panels a lighter edge against the editor and left the dark file labels easy to locate. The final VSIX produced #FAFBFC in both panel interiors without user color overrides. The file tree's hover (#E9E9E9) and inactive selection (#E1E3E4) remained distinct. [VS Code secondary sidebar implementation](https://github.com/microsoft/vscode/blob/main/src/vs/workbench/browser/parts/auxiliarybar/auxiliaryBarPart.ts) · [Final file-tree states](2026-11-19-aqua-lime-sidebars/file-states.png).

**Coverage.** In desktop VS Code 1.144.1, verified Modern UI, the active and hovered navigation icons, keyboard focus in Modern and classic modes, close-button hover, split-tab focus, Explorer selection, Extensions and its disabled action. Opened completion, Find, a word diff, a terminal, a notification and a dialog with primary and secondary actions. Inspected TSX, CSS, JSON and Markdown. TOML opened as plain text in the disposable profile. Remote/SSH colors were reviewed in configuration. Native evidence covers this Linux installation with the optional CSS enhancement disabled.

The generated review sheet covers 4,500 UI colors, 432 TextMate rules and 270 semantic tokens across nine files. Compared every file with the installed 0.9.9 preview. The only payload change was 44 UI values in Aqua Lime Light. The eight other payloads, all syntax values, sixteen ANSI slots and layered search/diff colors match the prior preview. Previously observed low contrast of yellow numbers on diff fills still applies. Built-in bracket hues and TOML grammar behavior depend on the host. [Resolved review sheet](resolved-themes.html) · [Computed states, exact deltas and SHA-256 hashes](2026-11-19-aqua-lime-sidebars/review.json).

**Delivery.** The working tree and a build from v0.9.8 with the revision applied produced identical VS Code theme files. The working tree's 285 tests and release-based build's 324 tests passed, as did TypeScript. VS Code installed the release-based VSIX as local prerelease 0.9.10. Its nine installed theme files matched the verified archive byte for byte. The long-session comfort judgment remains personal.
