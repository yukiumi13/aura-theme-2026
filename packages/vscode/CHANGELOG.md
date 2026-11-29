# Aura Modern Changelog

## 1.0.1 (November 29, 2026)

- Aqua Light and Lime Light use a neutral near-white editor and terminal (`#FBFBFB`). Lime keeps mint and green-cyan for selections and controls.
- All five light themes have family-specific green, yellow and cyan ANSI text colors. Aqua Lime Light retains its pure white canvas and white active tab.
- [Compare the five light themes in Kitty](https://github.com/yukiumi13/aura-theme-2026/blob/v1.0.1/docs/reviews/2026-11-29-kitty-light/kitty-light-before-after.png).

## 1.0.0 (November 19, 2026)

- Aqua Lime Light now uses white for the editor, terminal and active tab. A single near-white gray frames the Explorer, title bar and inactive tabs.
- The current file keeps a pale aqua highlight when focus returns to the editor. Hovering another file gives that row a neutral gray background.
- The other eight VS Code themes keep their previous palettes. Existing theme selections continue to work.

## 0.9.7 (September 30, 2026)

- Organize the optional Aqua effects guide around features, dependencies, setup, updates and removal. Explain which effects share the Gradients setting and how to set up another computer.
- Clarify that all nine themes work independently; Custom CSS and JS Loader is a separately installed, optional requirement for enhanced buttons, numeric badges and focus rings.
- Synchronize the GitHub overview with the current effects and Modern UI tab behavior. Theme palettes, effect styles and extension behavior are unchanged from 0.9.6.

## 0.9.6 (September 30, 2026)

- Add a shared cyan-to-mint focus treatment to inputs, primary buttons, toolbar icons and notification cards in the two Aqua Light themes. Vary glow density by control size and let notification cards relinquish their ring when a child control receives focus.
- Compile focus independently of action fills and numeric badge emphasis. Retain validation, severity, disabled states and all nine native theme palettes from 0.9.5.
- Focus effects are part of the optional Aqua gradient enhancement. After updating, run **Aura: Apply Gradient Setting** and reload VS Code to apply the new stylesheet.

## 0.9.5 (September 29, 2026)

- Default Modern UI tabs to **Pill**, so fresh installations retain theme-colored active tabs without a separate setup step or CSS loader.
- Respect explicit tab-style preferences. This editor-wide default applies while Aura Modern is enabled and does not change settings files or enable Modern UI.
- Keep all nine theme palettes and the optional button/badge effects unchanged.

## 0.9.4 (September 29, 2026)

- Add optional mint/cyan gradients to primary buttons in Aqua Light and Aqua Lime Light. Hover widens and deepens the cyan center; keyboard focus adds a soft mint glow.
- Give numeric activity badges a vertical cyan-to-green fill, a fine white edge, and a small glow inspired by the reference's level marker.
- Refine the two Aqua Light interfaces with white button borders, mint selection accents, and a neutral title separator. The nine themes retain their syntax and reading-surface colors.
- Add **Aura: Apply Gradient Setting** and **Aura: Show Gradient Status**. The enhancement is off by default and requires Custom CSS and JS Loader on desktop VS Code. Tabs, secondary and disabled buttons, spinners, and icon badges keep their native treatment.
- Compile the effects from shared colors and separate button/badge roles, with generated state and fallback reviews.
- Document the Modern UI **Pill** tab setting for editor versions whose connected tabs show white labels on a pale surface.

Requires VS Code 1.74 or newer. For gradient setup, reload instructions, and compatibility notes, see the README. Preview builds 0.9.0–0.9.3 were not published to the Marketplace; their final changes are included here.

## 0.8.0 (September 20, 2026)

- Add Aura Aqua Lime Light, with brighter summer syntax and the same UI and terminal palette as Aqua Light.
- Keep Aqua Light's original syntax roles and palette; the brighter option is a separate theme.
- Preserve the colored tab beneath close-button hover in Aqua and Lime, avoiding a pale hover tile behind a white close icon.
- Extend palette mappings to Modern UI tabs, panels, and shell surfaces so they follow the selected theme.
- Keep unfocused modified-tab indicators in each theme's modification color and restore the purple chart color.
- Align boolean and enum highlighting across TextMate and semantic tokens without splitting the shared syntax roles.

## 0.7.0 (September 19, 2026)

- Add Aura Lime Light and Aura Lime Dark: cyan tabs, mint navigation and actions, green-cyan hover, and small citrus accents. Light uses pale green-white surfaces; Dark retains Aura's violet-black foundation.
- Keep Aqua actions and Remote/SSH cyan, with mint reserved for badges and fine citrus edge accents.
- Fix invisible activity icons on unchecked hover/focus in Aqua and Lime's traditional activity bar. Light uses dark icons; Dark uses bright icons on tinted active surfaces. Editor backgrounds and syntax are unchanged.
- Keep all six existing theme selection IDs. Lime is available as a separate choice in Preferences: Color Theme.
- Support independent activity-bar hover and selection colors in VS Code's experimental Modern UI. Aqua and Lime Light restore white selected icons while keeping unchecked hover and keyboard focus readable; Dark retains bright icons on tinted selected surfaces.

## 0.6.3 (September 18, 2026)

- Introduce a four-color Aura wordmark and Modern subtitle, using the open-source Smooch and Jost fonts.
- Replace the extension icon and add a README header composed with a real VS Code screenshot.
- Name the extension Aura Modern and remove 2026 from the six theme display names. Saved theme selections remain compatible; theme colors are unchanged.

## 0.6.2 (September 18, 2026)

- Simplify the Marketplace description and group previews into Aura, Aqua, and Azure dark/light pairs.
- Move upgrade guidance into the changelog. Theme colors are unchanged.

## 0.6.1 (September 18, 2026)

- Rebase Aqua Dark on Aura Dark's near-black violet surfaces, foreground hierarchy, syntax palette, and terminal colors.
- Keep vivid aqua for active tabs, navigation, actions, focus, and restrained selection tints; remove the blue-green cast from the reading surfaces.
- Preserve subdued Aura comments and dim terminal text, with separate checks for secondary and primary text.
- Add a real Aqua Dark screenshot from the isolated fictional sample workspace.

## 0.6.0 (September 18, 2026)

- Rebuild Azure Dark and add Azure Light using Microsoft Fluent color ramps and explicit surface, syntax, interaction, and status roles.
- Curate the VS Code picker to six themes: Aura, Aqua, and Azure, each in Dark and Light.
- Normalize display names to Aura 2026 followed by family and appearance; retain the five existing selection IDs.
- Retire Cyan, Blue, Violet, Purple, Rose, Amber, Teal, Graphite, Ink, and the three Soft Dark/Soft Text entries from the VS Code package.
- Add Microsoft's MIT attribution for the selected Fluent color tokens.

**Upgrading from 0.5.x:** Saved selections for the retained Dark, Light, Aqua, and Azure themes continue to work under their new display names. If you used a retired variant, open **Preferences: Color Theme** and choose one of the six themes listed above.

## 0.5.5 (September 18, 2026)

- Add real VS Code screenshots for Dark, Light, and Aqua Light, captured from a fictional sample workspace in an isolated profile.
- Link directly to the VS Code Marketplace from the extension description.

## 0.5.4 (September 18, 2026)

- Identify the extension as an independently maintained, unofficial Aura fork in its name and description.
- Credit Dalton Menezes and the original project prominently while identifying yukiumi13 as this fork's maintainer.
- Replace the inherited Aura icon with a distinct 2026 palette icon.

## 0.5.3 (September 18, 2026)

- Soften Aqua Light's ordinary UI text and syntax colors for the airy, low-contrast Aura feel.
- Use white foregrounds on vivid aqua active tabs, activity items, buttons, badges, and Remote status controls, matching the reference's intended color pairing.
- Keep Aqua Dark's dark-on-aqua controls and the other 15 variants unchanged.

## 0.5.1 (September 17, 2026)

- Rebalance Aqua around vivid cyan active tabs, activity items, progress indicators, actions, and badges, with dark foregrounds on filled controls.
- Lift Aqua Light chrome toward white and replace the near-black Aqua Dark canvas with a lighter blue background and clearer surface levels.
- Increase syntax chroma, preserve neutral secondary content, and brighten dark error ink for readable layered diffs.
- Separate graphic accents from readable links/focus, retain neutral ordinary hover, and make filled-action hover brighter.
- Add contrast coverage for active activity items and focused, hovered, and unfocused tabs. Aura Light 2026 and all other non-Aqua theme colors remain unchanged.

## 0.5.0 (September 17, 2026)

- Add Aura Aqua Light 2026 and Aura Aqua Dark 2026 with sampled cyan actions, cold-paper/charcoal surfaces, and independently tuned syntax palettes.
- Use aqua for default action/Remote hover and dark UI interaction emphasis, independently of mint syntax and success colors.
- Use clear blue Aqua Light links, types, and focus, with neutral ordinary text and vivid aqua filled actions.
- Tune Aqua syntax for each appearance: blue types, violet control flow, orchid functions, mint strings, rose properties, amber numbers, and slate secondary text. Reuse role mappings without requiring default-theme color parity.
- Improve dark button normal-state contrast and keep compact status hover neutral.
- Preserve all pre-existing TextMate, semantic syntax, and terminal ANSI colors; include the MIT license in the VSIX.

## 0.4.2 (September 16, 2026)

- Match Remote/SSH status items to the mint-fill, dark-text action style in normal and hover states.
- Keep light list, menu, tab, and breadcrumb interactions neutral; use purple for search-match and link emphasis instead of mint text on gray surfaces.
- Remove persistent borders from primary, secondary, and extension-marketplace buttons while retaining keyboard focus indicators.

- Keep unfocused tab labels readable and preserve a subtle violet selection in an unfocused sidebar.
- Unify toolbar and tab hover fills with neutral list hover; remove hover-only tab borders.
- Separate UI success and Git colors from terminal ANSI; use semantic green for additions, purple for modifications, and orange for conflicts.
- Reduce inlay-hint emphasis to the secondary text level while retaining readable contrast.

## 0.4.1 (September 16, 2026)

- Refine Aura Light with soft neutral surfaces, darker chrome, and white floating widgets.
- Restore original Aura mint in actions and badges, plus mint text on a dark-violet Remote status item; keep syntax and terminal ink separate.
- Add explicit badge, prominent-action, action-border, and compact-hover roles so foreground/background pairs remain readable.

## 0.4.0 (September 15, 2026)

- Add Aura Light 2026 with a daylight Aura palette, shared UI and syntax roles, and light terminal ANSI colors.
- Separate chrome borders, widget shadows, guides, solid-fill foregrounds, and selection/diff surfaces for light and dark appearances.
- Map TextMate numeric constants to the number role when semantic highlighting is unavailable.

## 2.1.2 (February 19, 2022)
- Improve status bar colors when debbuging
- Improve breakpoint frame highlight

## 2.1.1 (February 17, 2022)
- Improve the Dart/Flutter support

## 2.1.0 (October 14, 2021)
- Add colors to editor inlay hint
- Update selection color to accent20
- Update JSX children texts to be green

## 2.0.1 (October 3, 2021)
- Replace Aura Dark to Aura Dark Plus but keeping the name
- Update yellow accents, like in functions, for an orange tone
- Update Shock pink accents as in object properties for a softer tone
- Update active and inactive selected file list items to have a clearer background for easier 
- Update scrollbar background color for the text selection accent making it clearer and with a slight transparency avoiding the loss of relevant information.
- jsx: Update the color of the component tags for better differentiation and more consistent with the color given at the time they are defined.
- Update the active tab foreground to be green
- Update active icon color on sidebar to green
- Better support for:
    - Elixir
    - Python
    - GraphQL
    - Env files
    - Markdown
    - CSS

## 1.4.2 (November 15, 2020)
- Update `entity.other.inherited-class` to be consistent with interface and classes colors
- Update `variable.parameter.tsx` to be consistent with foreground editor color

## 1.4.0 (November 12, 2020)
- Add italics on parameters
- Update scope colors
- Update TypeScript scope colors
- Update CSS scope colors
- Update template expression colors
- Update object properties access color to be consistent with object keys
- Update interface and class names and Object intances to the same color

## 1.3.0 (August 27, 2020)
- Update list item colors

![image](https://github.com/daltonmenezes/assets/blob/master/images/aura-theme/changelogs/v1.3.0/list-selection.gif?raw=true)

- Update attribute names to be more consistent with object keys color

![image](https://github.com/daltonmenezes/assets/blob/master/images/aura-theme/changelogs/v1.3.0/attribute-names.png?raw=true)

- Update function names to be more easier to identify by changing its color

![image](https://github.com/daltonmenezes/assets/blob/master/images/aura-theme/changelogs/v1.3.0/function-names.png?raw=true)

## 1.2.0 (August 21, 2020)
- Add title bar colors - [#8](https://github.com/yukiumi13/aura-theme-2026/issues/8)

## 1.1.1 (August 19, 2020)
- Update text selection background on inputs to be more clearer

## 1.1.0 (August 16, 2020)

- 🎉 Add Aura Dark Soft Text variant
- 🎉 Add Aura Dark Plus Soft Text variant
- 🎉 Add Aura Soft Dark Soft Text variant

## 1.0.0 (August 16, 2020)

- 🎉 Initial release 🎉
