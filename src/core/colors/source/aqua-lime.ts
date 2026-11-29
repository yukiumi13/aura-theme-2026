import { auraAquaLightBase, auraAquaLightSemantic } from './aqua'
import { composite, withAlpha } from '../roles/utils'

// Accepted Aqua Sample C: 2/3 OKLab interpolation from the published syntax
// toward the supplied summer reference. These are adapted text colors, not
// direct screenshot samples. See docs/reviews/2026-09-20-aqua-sampled/study.json.
export const aquaLimeLightSyntaxSource = {
  aqua: '#35BDCC',
  mint: '#47C491',
  lime: '#A9CD6E',
  yellow: '#DCB547',
}

// The terminal weights sit between the established daylight inks and syntax.
const { brand, status } = auraAquaLightSemantic
const summer = aquaLimeLightSyntaxSource
export const aquaLimeTerminalInks = {
  green: composite(withAlpha(summer.mint, '80'), brand.mintText),
  brightGreen: composite(withAlpha(summer.lime, '99'), brand.lime),
  yellow: composite(withAlpha(summer.yellow, '80'), status.warning),
  brightYellow: composite(withAlpha(summer.yellow, '99'), status.warning),
  cyan: composite(withAlpha(summer.aqua, '80'), brand.teal),
  brightCyan: composite(withAlpha(summer.aqua, '99'), brand.teal),
}

// One quiet frame surrounds the white editor, including the empty secondary sidebar.
const chrome = '#FBFBFB'
export const aquaLimeFrameBorder = '#E5E5E5'
export const aquaLimeLightBase = {
  ...auraAquaLightBase,
  background: auraAquaLightBase.elevated,
  appBackground: chrome,
  sidebar: chrome,
  panel: chrome,
  surface: '#F0F0F0',
  surfaceAlt: '#F8F8F8',
  surfaceHover: '#E9E9E9',
  border: '#DFDFDF',
  borderStrong: '#BFC2C4',
}

export const aquaLimeLightInput = '#F4F4F4'
export const aquaLimeInactiveSelection = '#E9F3F4'
