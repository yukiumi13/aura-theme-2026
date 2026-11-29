import { readFileSync, readdirSync } from 'fs'
import { spawnSync } from 'child_process'
import * as schemes from 'core/colors/schemes'
import { modernThemes } from 'ports/shared/modern-themes'

const directory = 'packages/oh-my-pi/themes'
const appearances = modernThemes(schemes)
const fileId = (name: string) => name.toLowerCase().replace(/ /g, '-')
const load = (id: string) =>
  JSON.parse(readFileSync(directory + '/' + id + '.json', 'utf8'))

function relativeLuminance(hex: string) {
  const channels = [1, 3, 5].map((offset) => {
    const v = parseInt(hex.slice(offset, offset + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

function contrastRatio(a: string, b: string) {
  const l1 = relativeLuminance(a)
  const l2 = relativeLuminance(b)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

it('ships the shared modern lineup and loadable theme files', () => {
  expect(readdirSync(directory).sort()).toEqual(
    appearances.map(({ name }) => fileId(name) + '.json').sort()
  )
})

it.each(appearances)(
  '$name maps distinct TUI surfaces, inks, and the shared terminal palette',
  ({ name, scheme }) => {
    const id = fileId(name)
    const theme = load(id)
    const { colors } = theme
    expect(theme.name).toBe(id)
    expect(Object.keys(colors)).toHaveLength(70)
    expect(colors).toMatchObject({
      text: scheme.baseForeground,
      assistantMessageText: scheme.baseForeground,
      userMessageText: scheme.baseForegroundStrong,
      toolTitle: scheme.baseForegroundStrong,
      toolDiffContext: scheme.baseForegroundMuted,
    })

    // Six core transcript surfaces must stay pairwise distinct so canvas/shell,
    // user prompts, settled file cards, running washes, errors, and hooks separate.
    const surfaces = [
      theme.terminal.background,
      colors.userMessageBg,
      colors.toolSuccessBg,
      colors.toolPendingBg,
      colors.toolErrorBg,
      colors.customMessageBg,
    ]
    expect(new Set(surfaces).size).toBe(6)

    // Borders, inks, and semantic labels must preserve distinct visual voices.
    expect(colors.border).not.toBe(colors.borderMuted)
    expect(colors.toolOutput).not.toBe(colors.userMessageText)
    expect(colors.toolOutput).not.toBe(colors.assistantMessageText)
    expect(colors.customMessageLabel).not.toBe(colors.accent)

    // Readability floors on actual receiving surfaces.
    expect(
      contrastRatio(colors.userMessageText, colors.userMessageBg)
    ).toBeGreaterThanOrEqual(7)
    expect(
      contrastRatio(colors.assistantMessageText, theme.terminal.background)
    ).toBeGreaterThanOrEqual(7)
    expect(
      contrastRatio(colors.toolOutput, theme.terminal.background)
    ).toBeGreaterThanOrEqual(5.5)
    expect(
      contrastRatio(colors.toolOutput, colors.toolSuccessBg)
    ).toBeGreaterThanOrEqual(5.5)
    expect(
      contrastRatio(colors.accent, colors.toolSuccessBg)
    ).toBeGreaterThanOrEqual(4.5)
    expect(
      contrastRatio(colors.accent, colors.toolPendingBg)
    ).toBeGreaterThanOrEqual(4.5)
    expect(
      contrastRatio(colors.toolDiffAdded, colors.toolSuccessBg)
    ).toBeGreaterThanOrEqual(4.5)
    expect(
      contrastRatio(colors.toolDiffRemoved, colors.toolSuccessBg)
    ).toBeGreaterThanOrEqual(4.5)
    expect(
      contrastRatio(colors.customMessageLabel, colors.customMessageBg)
    ).toBeGreaterThanOrEqual(3.5)

    expect(theme.export.pageBg).toBe(theme.terminal.background)
    expect(theme.export.cardBg).toBe(colors.toolSuccessBg)
    expect(theme.export.infoBg).toBe(colors.userMessageBg)
    expect(theme.terminal.ansi).toEqual([
      scheme.ansiBlack,
      scheme.ansiRed,
      scheme.ansiGreen,
      scheme.ansiYellow,
      scheme.ansiBlue,
      scheme.ansiMagenta,
      scheme.ansiCyan,
      scheme.ansiWhite,
      scheme.ansiBrightBlack,
      scheme.ansiBrightRed,
      scheme.ansiBrightGreen,
      scheme.ansiBrightYellow,
      scheme.ansiBrightBlue,
      scheme.ansiBrightMagenta,
      scheme.ansiBrightCyan,
      scheme.ansiBrightWhite,
    ])
    const ghostty = readFileSync('packages/ghostty/' + id + '.conf', 'utf8')
    theme.terminal.ansi.forEach((color: string, i: number) =>
      expect(ghostty).toContain('palette = ' + i + '=' + color)
    )
    for (const color of [
      ...Object.values(colors),
      ...Object.values(theme.export),
      ...theme.terminal.ansi,
    ])
      expect(color).toMatch(/^#[0-9A-F]{6}$/i)
  }
)

it('keeps the accepted Aqua Lime Light reading, input, status, and selection anchors', () => {
  const theme = load('aura-aqua-lime-light')
  expect(theme.terminal.background).toBe('#FFFFFF')
  expect(theme.colors).toMatchObject({
    statusLineBg: '#FBFBFB',
    userMessageBg: '#F4F4F4',
    selectedBg: '#E9F3F4',
    toolSuccessBg: '#F3F7F9',
    toolPendingBg: '#E5FBFB',
    toolErrorBg: '#F9EEEF',
    customMessageBg: '#F7F5FA',
    borderAccent: '#12DADD',
  })
})

it('refreshes managed copies, preserves custom profile files, and validates the presenter', () => {
  const result = spawnSync(
    process.execPath,
    ['tests/unit/ports/oh-my-pi/profile.mjs'],
    { encoding: 'utf8' }
  )
  if (result.status !== 0) throw Error(result.stderr || result.stdout)
})
