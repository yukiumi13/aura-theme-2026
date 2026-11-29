import { resolve } from 'path'
import { AuraAPI } from 'core'
import { composite, stripAlpha, withAlpha } from 'core/colors/roles/utils'
import { modernThemes } from '../shared/modern-themes'

const mix = (fg: string, bg: string, alphaHex: string) =>
  composite(withAlpha(stripAlpha(fg), alphaHex), stripAlpha(bg))

export async function OhMyPiPort(Aura: AuraAPI) {
  await Aura.copyExtraFiles(__dirname)
  for (const { name, family, appearance, scheme } of modernThemes(
    Aura.colorSchemes
  )) {
    const id = name.toLowerCase().replace(/ /g, '-')
    const light = appearance === 'light'
    const bg = stripAlpha(scheme.baseBackground)
    const auraDarkCanvas = !light && bg === '#09080D'

    // Primary interactive label accent (Edit/Write titles, paths, active focus).
    const labelAccent = light
      ? scheme.uiLinkHoverForeground
      : scheme.uiLinkForeground

    // Secondary companion accent for hook/custom messages, /btw mode, and subagents,
    // kept distinct from primary accent in every family.
    const customLabel =
      family === 'aura'
        ? light
          ? scheme.uiStatusSuccess
          : scheme.uiCompanion
        : light
        ? scheme.syntaxKeyword
        : scheme.syntaxFunction

    // 5-tier surface hierarchy separating:
    // 1) open canvas (assistant prose, thinking, transparent bash/shell frames)
    // 2) grounded neutral human prompt band (userMessageBg)
    // 3) airy family-tinted file/artifact cards (toolSuccessBg)
    // 4) live family active wash while streaming/running (toolPendingBg)
    // 5) companion-tinted system/hook callouts (customMessageBg) + soft error wash (toolErrorBg)
    const userMessageBg = light
      ? scheme.uiInputBackground !== bg
        ? scheme.uiInputBackground
        : mix(scheme.baseForeground, bg, '10')
      : auraDarkCanvas
      ? mix(scheme.baseForeground, bg, '16')
      : mix(scheme.baseSurfaceHover, scheme.baseSurface, '99')

    const toolTintSource =
      family === 'lime' && light
        ? scheme.uiStatusSuccess
        : scheme.uiLinkForeground

    const toolSuccessBg = light
      ? mix(
          toolTintSource,
          bg,
          bg === '#FFFFFF' ? '11' : family === 'lime' ? '0F' : '0E'
        )
      : auraDarkCanvas
      ? mix(toolTintSource, bg, family === 'aura' ? '13' : '14')
      : mix(toolTintSource, bg, '14')

    const pendingTintSource =
      family === 'lime' && !light ? scheme.uiLinkForeground : scheme.uiAccent

    const toolPendingBg = light
      ? mix(pendingTintSource, bg, family === 'aura' ? '1A' : '1C')
      : mix(pendingTintSource, bg, family === 'aura' ? '26' : '22')

    const toolErrorBg = light
      ? mix(scheme.statusError, bg, '16')
      : mix(scheme.statusError, bg, '1E')

    const customTintSource =
      family === 'aura'
        ? customLabel
        : !light
        ? auraDarkCanvas
          ? scheme.syntaxType
          : scheme.syntaxKeyword
        : customLabel

    const customMessageBg = light
      ? mix(customTintSource, bg, '11')
      : mix(customTintSource, bg, auraDarkCanvas ? '1E' : '1C')

    const statusLineBg = light
      ? scheme.baseAppBackground
      : auraDarkCanvas
      ? mix(scheme.baseSurface, bg, 'CC')
      : scheme.baseAppBackground

    const selectedBg = light
      ? composite(scheme.uiListSelectionInactiveBackground, bg)
      : composite(scheme.uiListSelectionFocusBackground, bg)

    // 4-weight border hierarchy:
    // - borderMuted: soft card frame for Edit/Write/Custom cards
    // - border: structural rule for dialogs, composer box, markdown HR
    // - dim: crisp technical frame for settled Bash/Shell & Read cards + metadata
    // - borderAccent: vivid focus/active rail
    const borderMuted = light
      ? mix(toolTintSource, scheme.baseBorder, '2A')
      : mix(toolTintSource, scheme.baseBorderStrong, '2C')

    const border = light
      ? mix(scheme.baseBorderStrong, scheme.baseBorder, '75')
      : mix(scheme.baseForegroundSubtle, scheme.baseBorderStrong, '38')

    const mdCodeBlockBorder = light
      ? scheme.baseBorderStrong
      : mix(scheme.baseForegroundMuted, scheme.baseBorderStrong, '40')

    // 5-voice typographic ink ladder:
    // - userMessageText (baseForegroundStrong): crispest anchor for human prompts
    // - assistantMessageText / text (baseForeground): balanced reading prose
    // - toolOutput: slightly quieter technical stdout/log ink
    // - toolDiffContext (baseForegroundMuted): receded context so +/- diffs pop
    // - thinkingText: softest italic whisper for internal reasoning
    const toolOutput = mix(
      scheme.baseForeground,
      scheme.baseForegroundMuted,
      'B8'
    )

    const dim = light
      ? scheme.baseForegroundSubtle
      : mix(scheme.baseForeground, scheme.baseForegroundSubtle, '18')

    const thinkingText = light
      ? scheme.baseForegroundSubtle
      : mix(scheme.baseForegroundMuted, scheme.baseForegroundSubtle, '40')

    const mdListBullet =
      family === 'aura' ? labelAccent : scheme.uiStatusSuccess

    await Aura.createPort({
      template: resolve(__dirname, 'templates/theme.json'),
      outputDist: resolve(
        Aura.constants.folders.distFolder,
        'oh-my-pi/themes'
      ),
      outputFileName: id,
      replacements: {
        ...scheme,
        id,
        labelAccent,
        customLabel,
        userMessageBg,
        toolSuccessBg,
        toolPendingBg,
        toolErrorBg,
        customMessageBg,
        statusLineBg,
        selectedBg,
        borderMuted,
        border,
        mdCodeBlockBorder,
        toolOutput,
        dim,
        thinkingText,
        mdListBullet,
      },
    })
  }
}
