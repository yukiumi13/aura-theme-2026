# Oh My Pi 1.1.0 theme & transcript hierarchy redesign review

Redesigned the nine compiled Oh My Pi themes (`packages/oh-my-pi/themes/*.json`) and added an opt-in structured transcript presenter (`packages/oh-my-pi/presenter.js`) targeting local `omp v19.1.0`, while keeping Aura Modern's shared source palettes and VS Code themes untouched.

## Motivation & baseline findings

Inspecting the v1.0.0 OMP port in live resumed sessions and `omp gallery` revealed why dense OMP transcripts (user prompts, thinking, assistant Markdown, `bash`, `edit`, `write`, `read`, `grep`, and custom/hook messages) blurred together:

- **Regression (surface collapse):** `toolPendingBg`, `toolSuccessBg`, `customMessageBg`, and `statusLineBg` all resolved to `baseAppBackground` (`#FBFBFB` on `#FFFFFF` Aqua Lime Light, `#0A090F` on `#09080D` Aura/Aqua/Lime Dark, `#F0F0F0` on Azure Light). Because `bash` renders transparently (`applyBg: false`) while `edit`/`write`/`read` paint `toolSuccessBg` (`applyBg: true`), an invisible `toolSuccessBg` erased OMP's native visual separation between shell runs and file cards.
- **Regression (dark prompt & code-fence visibility):** On `#09080D` dark themes, `userMessageBg` (`#0F0D16`, +6 RGB) and `mdCodeBlockBorder` (`#241F31`) nearly vanished against the canvas, and `selectedBg` on Aqua Dark (`#15121C`) dropped Aqua Dark's accepted cyan selection (`#13282D`).
- **Regression (ink & border monotony):** Seven foreground roles (`text`, `assistantMessageText`, `userMessageText`, `customMessageText`, `toolOutput`, `toolDiffContext`, `mdCodeBlock`) shared one color, `border === borderMuted`, and `customMessageLabel === accent`.
- **Structural host limit:** In stock OMP layout (`extensionRenderers.transcriptPresenters: false`), `edit` and `write` share `toolSuccessBg`, `borderMuted`, and `accent` headers (and in the `unicode` preset, the same `✎` icon).

## Design adjustments

All colors are derived algebraically from each family's existing Aura Modern roles via `composite(withAlpha(...))` in `src/ports/oh-my-pi/index.ts`; no alien literals or cross-family overrides were introduced.

### 1. Six-surface hierarchy across all nine themes

| Theme | Canvas (`bg`) | User Prompt (`userMessageBg`) | Settled File Card (`toolSuccessBg`) | Running Wash (`toolPendingBg`) | Error Blush (`toolErrorBg`) | Custom / Hook (`customMessageBg`) | Status (`statusLineBg`) | Selection (`selectedBg`) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `aura-aqua-lime-light` | `#FFFFFF` | `#F4F4F4` | `#F3F7F9` | `#E5FBFB` | `#F9EEEF` | `#F7F5FA` | `#FBFBFB` | `#E9F3F4` |
| `aura-aqua-light` | `#F8FCFE` | `#EDF2F4` | `#EEF5F9` | `#DFF8FA` | `#F3EBEE` | `#F0F2F9` | `#F5F9FB` | `#DDF6F7` |
| `aura-aqua-dark` | `#09080D` | `#1B1A20` | `#0A181D` | `#0A2429` | `#261318` | `#1B1529` | `#0E0C14` | `#13282D` |
| `aura-lime-light` | `#FBFDFB` | `#F0F3F1` | `#ECF4F1` | `#E1F9F8` | `#F5ECEB` | `#F3F3F7` | `#F5F9F3` | `#E8F5D6` |
| `aura-lime-dark` | `#09080D` | `#1B1A20` | `#101A1A` | `#152623` | `#261318` | `#1B1529` | `#0E0C14` | `#17352F` |
| `aura-light` | `#F8F9FA` | `#EBEDEE` | `#F1EFF7` | `#EAE6F4` | `#F3E8EA` | `#E7F0EE` | `#F0F2F5` | `#E9E5F3` |
| `aura-dark` | `#09080D` | `#1B1A20` | `#14101F` | `#201931` | `#261318` | `#132523` | `#0E0C14` | `#241B43` |
| `aura-azure-light` | `#FAFAFA` | `#EEEEEE` | `#EDF2F7` | `#E0EAF3` | `#F5E8E9` | `#F0EFF7` | `#F0F0F0` | `#EBF3FC` |
| `aura-azure-dark` | `#1F1F1F` | `#2F2F2F` | `#242A30` | `#28323C` | `#362A2A` | `#2E2D36` | `#141414` | `#082338` |

### 2. Borders, inks, and semantic accents

- **Borders:** `borderMuted` softly frames filled `edit`/`write`/custom cards; `border` draws dialogs and Markdown rules; `dim` keeps settled `bash` and `read` frames crisper and technical; `mdCodeBlockBorder` (`#BFC2C4` light / `#524C5F` Aura dark / `#6A6A6A` Azure dark) makes fenced code legible; `borderAccent` keeps each family's focus accent (`#12DADD` Aqua/Lime, `#7043C1`/`#A277FF` Aura, `#0F6CBD`/`#62ABF5` Azure).
- **Inks:** `userMessageText` (`baseForegroundStrong`, 8.27–15.27:1 on `userMessageBg`) anchors human prompts; `assistantMessageText` (`baseForeground`, 7.12–14.40:1 on canvas) carries prose; `toolOutput` (72/28 blend of foreground/muted, 5.64–12.64:1) steps stdout back gently; `toolDiffContext` (`baseForegroundMuted`) lets `toolDiffAdded`/`toolDiffRemoved` (4.96–14.83:1 on `toolSuccessBg`) stand out; `thinkingText` recedes as soft italic reasoning.
- **Labels:** `accent` marks mutation headers (`Edit`/`Write`) and paths; neutral `toolTitle` marks read-only inspection (`Read`, `Grep`, `Glob`) and Bash `Output`; secondary `customMessageLabel` marks custom/hook frames, `/btw` mode, and subagents (`#8669BA`/`#D49DFF` on Aqua/Lime, `#006B4D`/`#61FFCA` on Aura, `#6656D1`/`#C6B1DE` on Azure).

### 3. Opt-in structured transcript presenter

`packages/oh-my-pi/extension.js` now registers `auraTranscriptPresenter` (`presenter.js`). When `extensionRenderers.transcriptPresenters` is `false` (OMP default), OMP draws full cards with the redesigned theme surfaces. When enabled, settled calls condense into aligned, color-coded rows with a quiet `│` gutter spine (`SHELL` in `bashMode`, `EDIT` in `warning` + diff stats/lines, `WRITE` in `syntaxFunction`, `READ` in `muted`, `GREP`/`GLOB`/`FIND` in `dim`, `AGENT` in `customMessageLabel`), while streaming calls (`isPartial`) and failures (`isError`) stay expanded as full cards and `Ctrl+O` expands any row.

### 4. Accepted choices preserved

- Aqua Lime Light retains pure `#FFFFFF` terminal canvas, `#F4F4F4` user input band, `#FBFBFB` status bar, `#E9F3F4` selection, `#12DADD` focus accent, and its soft summer syntax (including yellow numbers `#DCB547`).
- Aura Dark, Aqua Dark, and Lime Dark keep `#09080D` canvas; Azure Light/Dark stay on Fluent neutrals (`#FAFAFA` / `#1F1F1F`) and Fluent blues.
- All 16 `terminal.ansi` slots match the shared Aura terminal palette; `symbols.preset` and user icon preferences are not overridden so Nerd Font presets remain intact.

## Local OMP visual inspection

All captures below were rendered by the local `omp v19.1.0` binary in an isolated temporary profile using a fictional session fixture (`src/parser.ts` / `NOTES.md`, no personal data) captured via 24-bit truecolor `tmux` and `omp gallery`:

- **Aqua Lime Light:** [Stock layout](2026-11-28-oh-my-pi-redesign/aqua-lime-light-stock.png) · [Structured presenter](2026-11-28-oh-my-pi-redesign/aqua-lime-light-presenter.png) · [Tool & composer gallery](2026-11-28-oh-my-pi-redesign/aqua-lime-light-gallery.png)
- **Aqua Dark:** [Stock layout](2026-11-28-oh-my-pi-redesign/aqua-dark-stock.png) · [Structured presenter](2026-11-28-oh-my-pi-redesign/aqua-dark-presenter.png) · [Tool & composer gallery](2026-11-28-oh-my-pi-redesign/aqua-dark-gallery.png)
- **Other families (stock layout):** [Aura Light](2026-11-28-oh-my-pi-redesign/aura-light-stock.png) · [Aura Dark](2026-11-28-oh-my-pi-redesign/aura-dark-stock.png) · [Lime Light](2026-11-28-oh-my-pi-redesign/lime-light-stock.png) · [Lime Dark](2026-11-28-oh-my-pi-redesign/lime-dark-stock.png) · [Azure Light](2026-11-28-oh-my-pi-redesign/azure-light-stock.png) · [Azure Dark](2026-11-28-oh-my-pi-redesign/azure-dark-stock.png)

Inspected states: user prompt, thinking block, assistant prose + Markdown (heading, link, inline code, blockquote, bullets, fenced TS code), `grep`, `read`, `edit` (in-progress, done, failed), `write` (done), `bash` (in-progress, done, failed), framed custom hook message (`workspace-hook`), warnings/update banners, `rail`/`field`/`band` composers, and bottom status line.

## Coverage gaps

- `aura-aqua-light` was inspected in the earlier v1b pass and verified numerically after the final `userMessageBg` tweak (`#EDF2F4`), though not re-screenshotted in the final batch.
- Interactive slash-command picker overlays, 256-color fallback terminals, HTML `--export` output, Tern native host rendering, `display.shellVisualization: true` live shimmer frames, and simultaneous multi-subagent transcripts were not visually captured in this run.
- VS Code packages were not modified; `node scripts/review-vscode-themes.js` confirmed all nine shipped VS Code themes remain unchanged.

## Verified payload hashes (SHA-256)

```text
8e5f5addb96e430620094dfcbbc8617b6c765a24bc7612ac28cb4685b2c4516b  packages/oh-my-pi/themes/aura-aqua-dark.json
3af6e4d9d591e10d108fc8306a2c860778058a7b38e4b69fda73bf4f4a846f55  packages/oh-my-pi/themes/aura-aqua-light.json
0e885fb89eaab61e46f6d16923e95212ec70fcf60b7191745b6cc91e1006c8ea  packages/oh-my-pi/themes/aura-aqua-lime-light.json
5cfc1e35772cc95a6c8e7bf0c156f8a71edcb1e8cfd575f54d2e9a614b8a1f96  packages/oh-my-pi/themes/aura-azure-dark.json
000a5406a25ee2dfbdf0de52d77ac5f6327ae3c3a6b2b4cf63f111a353b87883  packages/oh-my-pi/themes/aura-azure-light.json
5518c5a03d8e46214277eaf43e7b5aa0d0a17222ceb7bd490f186a5219fb17d8  packages/oh-my-pi/themes/aura-dark.json
7fedaaa000b0a77ad9d6195f872816ce2e4e9493b541bd1368287880878dccec  packages/oh-my-pi/themes/aura-light.json
255304fb2c5ef1538b2e1b36db94f76acbd55314f53605dc282be11b386b0e9b  packages/oh-my-pi/themes/aura-lime-dark.json
0fbf15be8774945b60529248ccb89699f74757ed2dd0e74b1b36e18331325fa0  packages/oh-my-pi/themes/aura-lime-light.json
1f8358446ae5e59be1a06472558cac45aea683c977aadd1868786530e6a99500  packages/oh-my-pi/extension.js
49bd52c73d1a5c770d44eb7b839204decfb58c47f00ad28945c364cada2a26af  packages/oh-my-pi/presenter.js
a6370b1fb5d39c227960b2b42d881900cd349ce69de106b1fd229496978030b3  packages/oh-my-pi/sync.js
26d6fbcceee70892b0968fe46e56bd9f8504eb1becec9d82d6e7d192054e368b  packages/oh-my-pi/package.json
```
