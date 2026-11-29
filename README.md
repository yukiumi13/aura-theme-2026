# Aura Modern for Oh My Pi

Nine light and dark themes compiled from Aura Modern 1.0.0, redesigned for high-density Oh My Pi transcripts so shell commands, file edits, file writes, user prompts, assistant prose, and custom/hook messages separate cleanly at a glance.

## Visual hierarchy

Every appearance maps Oh My Pi's 70 TUI tokens onto a 5-tier surface system, 4-weight border scale, and 5-voice ink ladder grounded in its Aura family palette:

- **Open canvas** — assistant prose, italic thinking, inline search trees (`grep`/`glob`), and settled `bash` shell cards (which render without a card fill).
- **Grounded neutral band (`userMessageBg`)** — your prompts and filled composers, paired with strong ink (`userMessageText`) to anchor each turn.
- **Airy family-tinted card (`toolSuccessBg`)** — completed `edit`, `write`, and `read` artifact cards, bordered softly (`borderMuted`) so they separate immediately from transparent `bash` frames and neutral user prompts.
- **Live active wash (`toolPendingBg`) & soft error wash (`toolErrorBg`)** — running/streaming tool calls carry a subtle family tint that settles on completion; failed calls shift to a soft rose blush with an error border.
- **Companion-tinted callout (`customMessageBg`)** — hook/system messages use a secondary family hue (`customMessageLabel`) distinct from primary tool accents.

## Install

```sh
omp install github:yukiumi13/aura-theme-2026#omp-v1.1.0
```

Start a new interactive `omp` session, then open **/settings → Appearance → Light Theme** and choose **aura-aqua-lime-light**. Set **Dark Theme** to **aura-aqua-dark** for a matching pair. In an ordinary terminal, set its background to white (`#FFFFFF`) for Aqua Lime Light or `#09080D` for Aura/Aqua/Lime Dark.

```sh
omp config set theme.light aura-aqua-lime-light
omp config set theme.dark aura-aqua-dark
```

Available themes: `aura-dark`, `aura-light`, `aura-aqua-dark`, `aura-aqua-light`, `aura-aqua-lime-light`, `aura-lime-dark`, `aura-lime-light`, `aura-azure-dark`, and `aura-azure-light`.

## Optional structured transcript presenter

The plugin also registers a zero-dependency, theme-token-driven transcript presenter that gives settled `SHELL`, `EDIT`, `WRITE`, `READ`, `GREP`/`GLOB`/`FIND`, `AGENT`, and hook messages distinct color-coded category badges and compact previews while keeping active streaming calls and errors expanded in full cards. Press `Ctrl+O` on any row to expand its full card.

It follows Oh My Pi's opt-in setting (default `false`):

```sh
omp config set extensionRenderers.transcriptPresenters true
```

To keep stock full-card rendering with the redesigned surfaces, leave `extensionRenderers.transcriptPresenters` set to `false`.

## Bash transcript

For a quieter Bash transcript without execution annotations, run `omp config set display.shellVisualization false` and start a new session.

## Profile files

On session startup the plugin syncs the nine managed themes into the active agent profile's `themes/` directory using per-file SHA-256 receipts so existing custom edits and symbolic links remain untouched. Theme selection, composer shape, fonts, icons, shortcuts, status-line layout, and model configuration stay under your control.

To uninstall, choose another theme and run `omp plugin uninstall omp-aura-modern`.

[Source and design notes](https://github.com/yukiumi13/aura-theme-2026/blob/main/docs/OH_MY_PI_DESIGN.md)
