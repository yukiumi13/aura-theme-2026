# Aqua Lime Light on white paper

Aqua Lime Light now uses white for its editor, terminal and active editor tab. The sidebar is a step darker, and inputs have their own pale gray fill. The first impression in the sample TSX file is the code on a page. A cyan Explorer icon still indicates the active view, and mint badges carry counts. The game reference informed those accents. The white canvas and gray input come from the owner's Orca example. The separate Aqua and Lime pairs retain their cold white and green-white designs.

[Before](2026-11-19-aqua-lime-paper/before.png) · [After](2026-11-19-aqua-lime-paper/after.png) · [Terminal](2026-11-19-aqua-lime-paper/terminal.png). These captures show the same fictional document in desktop VS Code 1.144.1. Tab order and the empty secondary sidebar hint vary between the two isolated profiles.

| VS Code color | v0.9.8 | Revised |
| --- | --- | --- |
| editor.background, terminal.background | #F8FCFE | #FFFFFF |
| sideBar.background | #F5F9FB | #F5F5F5 |
| editorGroupHeader.tabsBackground | #EFF5F8 | #F0F0F0 |
| tab.activeBackground / foreground | #12DADD / #FFFFFF | #FFFFFF / #394952 |
| input.background, inlineChatInput.background | #F8FCFE | #F4F4F4 |
| editor.lineHighlightBackground | #F0FAFB | #F8F8F8 |
| list.inactiveSelectionBackground | #DDF6F7 | #E1E3E4 |
| list.hoverBackground | #ECF1F5 | #E9E9E9 |

The first neutral pass assigned the same fill to an inactive selection and a hovered file. The final darker selected row stays identifiable while the pointer moves over its neighbor. The white active tab also needs dark close-action ink. Its hovered close icon rendered at #394952 on white. The shape and lightness of the tab carry selection in Modern UI, where some border tokens are hidden. [File tree with both states](2026-11-19-aqua-lime-paper/file-states.png)

**Native inspection.** The installed preview ran in a fresh profile with Modern UI enabled and the optional CSS enhancement off. Checked the Explorer, activity selection and unchecked hover, keyboard focus, focused and unfocused split tabs, Extensions and its disabled action, completion, text selection, Find, terminal ANSI output, a word diff and a local notification. Modern selected Explorer used white ink. Keyboard focus on unchecked Search used #394952 in both Modern and classic layouts. The command palette showed white around a #F4F4F4 input. The notification action kept white text on cyan and darkened to #0FC9CE on hover. Secondary dialog buttons changed from #F0F0F0 to #E9E9E9 with dark text. TSX, CSS, JSON and Markdown rendered with language highlighting. The sample TOML file opened in Plain Text on this installation. [Palette](2026-11-19-aqua-lime-paper/palette.png) · [Diff](2026-11-19-aqua-lime-paper/diff.png) · [Notification](2026-11-19-aqua-lime-paper/notice.png) · [Runtime observations and payload hashes](2026-11-19-aqua-lime-paper/native-checks.json)

**Resolved review.** Ran the repository VS Code review generator and examined the resolved surface changes against the previous inventory of all nine themes. Of 500 explicit UI values in Aqua Lime Light, 168 changed. Its 48 ordered TextMate rules, 30 semantic tokens and all 16 ANSI slots matched the accepted version. Each of the other eight VS Code files matched v0.9.8 byte for byte. Inputs, widgets, terminal borders, disabled colors, Git states, notifications, Remote/SSH, overview rulers, alpha overlays and less common surfaces were included. The built-in bracket-pair colors still come from the host. CSS selectors and Markdown syntax were visible in the native inspection. [Full resolved sheet](resolved-themes.html)

The soft yellow number ink (#DCB547) remains a legibility tradeoff. The inserted line and word overlays composite to approximately #EAF3F0 on white. The number-to-surface contrast there is about 1.73:1, compared with 1.68:1 before. Numeric values still recede on busy diffs. The chosen adjustment preserves the owner's summer syntax and white-on-cyan actions. Runtime coverage of Remote/SSH, TOML-specific highlighting, other platforms, optional CSS and sustained personal use remains open.

**Delivery and verification.** The current working tree contains the shared source change, regenerated VS Code and Zed themes and review inventories. The separate build against the released v0.9.8 commit (6f076a2) also regenerated the derived Kitty and Ghostty files. The current tree and the release-based build produced identical VS Code theme files. TypeScript passed in both builds, with 285 tests passing on the working tree and 324 on the release-based build. The VSIX uses that release-based implementation and identifies itself as local prerelease 0.9.9. VS Code installed it in the disposable profile, and all nine installed files matched the verified package. The earlier branch and pre-existing changes remain in place.
