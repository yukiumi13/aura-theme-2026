# Aura Modern for Oh My Pi

The [plugin](../packages/oh-my-pi) compiles all nine appearances from the same named roles as Aura Modern 1.0.1 and targets Oh My Pi 19.1.0. Build it from the repository root with `yarn build only oh-my-pi`. See the [redesign visual review](reviews/2026-11-28-oh-my-pi-redesign.md) and the [initial port review](reviews/2026-11-20-oh-my-pi.md) for local OMP captures.

## Differentiating transcript elements

Oh My Pi renders many distinct block types in one vertical stream: user prompts, assistant prose, thinking blocks, shell (`bash`) runs, file mutations (`edit`, `write`), file inspection (`read`, `grep`, `glob`), custom/hook callouts, and composer/status chrome. The redesigned port separates them across five orthogonal channels without departing from each family's accepted Aura palette:

1. **Five-tier surfaces** (all 6 core backgrounds are pairwise distinct on every appearance):
   - **Terminal canvas** (`terminal.background`): pure family reading paper (`#FFFFFF` for Aqua Lime Light, `#09080D` for Aura/Aqua/Lime Dark, `#1F1F1F` for Azure Dark). Holds assistant prose, italic thinking, inline `grep`/`glob`, and transparent `bash` frames (`applyBg: false`).
   - **User prompts** (`userMessageBg`): grounded neutral band (`#F4F4F4` on Aqua Lime Light, `#1B1A20` on Aura/Aqua/Lime Dark, `#2F2F2F` on Azure Dark) paired with strong ink (`userMessageText`).
   - **Settled file cards** (`toolSuccessBg`): airy family-tinted surface (`#F3F7F9` on Aqua Lime Light, `#0A181D` on Aqua Dark, `#14101F` on Aura Dark) painted on `edit`, `write`, and `read` so file artifacts immediately separate from unfilled `bash` frames and neutral user bands.
   - **Live running wash** (`toolPendingBg`): subtly brighter family tint while streaming/executing that settles cleanly onto `toolSuccessBg` on completion.
   - **Error blush** (`toolErrorBg`) and **companion callout** (`customMessageBg`): rose blush for failures (`#F9EEEF` / `#261318`) and a secondary family tint (orchid on Aqua/Lime/Azure, mint on Aura) for hook/custom messages.
2. **Four-weight borders**: `borderMuted` softly frames filled `edit`/`write`/custom cards; `border` draws structural dividers; `dim` gives settled `bash` and `read` cards a crisper technical frame; `borderAccent` marks active focus/composer rails; `mdCodeBlockBorder` remains legible on both light and dark canvases.
3. **Five-voice ink ladder**: `userMessageText` (strongest) → `assistantMessageText` (primary reading) → `toolOutput` (slightly quieter technical stdout) → `toolDiffContext` (muted so `toolDiffAdded`/`toolDiffRemoved` pop) → `thinkingText` (softest italic reasoning).
4. **Role-separated labels**: `accent` marks mutation headers (`Edit`, `Write`) and paths; neutral `toolTitle` marks read-only inspection (`Read`, `Grep`, `Glob`) and Bash `Output` dividers; secondary `customMessageLabel` marks hook/custom cards, `/btw` mode, and subagent counts.
5. **Opt-in structured presenter** (`presenter.js`): registered via `pi.registerTranscriptPresenter` and active only when the user enables `extensionRenderers.transcriptPresenters`. Gives settled `SHELL`, `EDIT`, `WRITE`, `READ`, `GREP`/`GLOB`/`FIND`, `AGENT`, and custom/user-shell blocks distinct semantic badges and compact previews using exclusively active theme tokens, while keeping live streaming calls and errors in full cards (`Ctrl+O` expands any row).

| Role | Aqua Lime Light | Aqua Dark | OMP behavior |
| --- | --- | --- | --- |
| Terminal canvas | `#FFFFFF` | `#09080D` | Assistant prose, thinking, transparent `bash`, `grep`/`glob` |
| User prompt | `#F4F4F4` | `#1B1A20` | User message band and filled composer (`userMessageText` strong) |
| Settled file card | `#F3F7F9` | `#0A181D` | Completed `edit`, `write`, and `read` cards (`borderMuted` frame) |
| Running tool wash | `#E5FBFB` | `#0A2429` | Streaming/in-progress tool cards (`accent` frame) |
| Error tool wash | `#F9EEEF` | `#261318` | Failed tool cards (`error` frame) |
| Custom / hook card | `#F7F5FA` | `#1B1529` | Framed system/hook messages (`customMessageLabel` orchid/lavender) |
| Status bar | `#FBFBFB` | `#0E0C14` | Bottom status line chrome |
| List selection | `#E9F3F4` | `#13282D` | Selected menu and list rows |
| Focus rail | `#12DADD` | `#12DADD` | Active composer rail/caps (`borderAccent`) |
| Diff ink | `#006B4D` / `#B93844` | `#61FFCA` / `#FF6767` | Added / removed lines over `toolSuccessBg` with muted context |

## Packaging

OMP discovers custom theme JSON files in the active profile. Its startup extension (`extension.js`) syncs managed theme copies via `sync.js` (protecting existing custom files and symlinks with SHA-256 receipts) and registers the opt-in `auraTranscriptPresenter`. The package has no install scripts or npm dependencies.

The GitHub tag `omp-v1.1.1` has the generated plugin as its repository root, as required by the OMP Git installer. Its commit has the corresponding full source commit on `main` as its parent, and the release tarball `omp-aura-modern-1.1.1.tgz` contains the same plugin files.

[OMP theme contract](https://github.com/can1357/oh-my-pi/blob/v19.1.0/docs/theme.md) · [Transcript presenters](https://github.com/can1357/oh-my-pi/blob/v19.1.0/docs/extensions.md#transcript-presenter)
