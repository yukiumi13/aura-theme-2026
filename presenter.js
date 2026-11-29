// Opt-in Aura Modern structured transcript presenter for Oh My Pi.
// Runs only when the user enables `extensionRenderers.transcriptPresenters`.
// Uses exclusively OMP semantic theme tokens so every Aura Light/Dark family
// harmonizes automatically without hard-coded colors.

const MAX_INLINE = 72
const MAX_PREVIEW_LINE = 86

function span(t, s) {
  return s ? { t, s } : { t }
}

function oneLine(value, max = MAX_INLINE) {
  if (typeof value !== 'string') return ''
  const clean = value
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (clean.length <= max) return clean
  return clean.slice(0, Math.max(1, max - 1)) + '…'
}

function firstText(result) {
  const items = result?.content
  if (!Array.isArray(items)) return ''
  for (const item of items) {
    if (item && item.type === 'text' && typeof item.text === 'string') {
      return item.text
    }
  }
  return ''
}

function nonEmptyLines(text) {
  if (typeof text !== 'string' || !text) return []
  return text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\t/g, '  ').trimEnd())
    .filter((line) => line.trim().length > 0)
}

function shortPath(raw) {
  if (typeof raw !== 'string') return ''
  // Strip hashline wrapper `[path#TAG]` if present
  const unwrapped =
    raw.startsWith('[') && raw.endsWith(']')
      ? raw.slice(1, raw.includes('#') ? raw.indexOf('#') : -1)
      : raw
  return oneLine(unwrapped, 60)
}

function formatDuration(ms) {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return ''
  if (ms < 1000) return `${Math.round(ms)}ms`
  return `${(ms / 1000).toFixed(1)}s`
}

function tag(label, style) {
  return [span(label.padEnd(5), style), span('  ')]
}

function presentBash(block) {
  const args = block.args || {}
  const details = block.result?.details || {}
  const cmd = oneLine(
    typeof args.command === 'string' ? args.command : '',
    MAX_INLINE
  )
  const label = [...tag('SHELL', 'bashMode strong')]
  label.push(span(cmd || '(shell)', 'text'))
  const dur = formatDuration(details.wallTimeMs)
  if (dur) label.push(span(` · ${dur}`, 'dim'))

  const lines = nonEmptyLines(firstText(block.result))
  const rows = []
  const previewCount = Math.min(2, lines.length)
  for (let i = 0; i < previewCount; i++) {
    rows.push([
      span('│ ', 'dim'),
      span(oneLine(lines[i], MAX_PREVIEW_LINE), 'toolOutput'),
    ])
  }
  if (lines.length > previewCount) {
    rows.push([
      span('│ ', 'dim'),
      span(`… +${lines.length - previewCount} more lines`, 'dim'),
    ])
  }
  return { compact: { label, rows } }
}

function parseDiffSummary(diffText) {
  if (typeof diffText !== 'string' || !diffText) {
    return { added: 0, removed: 0, samples: [] }
  }
  let added = 0
  let removed = 0
  const samples = []
  for (const raw of diffText.replace(/\r\n?/g, '\n').split('\n')) {
    const isAdd = /^\+(?!\+\+)/.test(raw)
    const isDel = /^-(?!--)/.test(raw)
    if (!isAdd && !isDel) continue
    if (isAdd) added++
    else removed++
    if (samples.length < 2) {
      const sign = isAdd ? '+' : '-'
      const body = raw.replace(/^[+-](?:\s*\d+\|)?/, '')
      samples.push({
        sign,
        body: oneLine(body, MAX_PREVIEW_LINE),
        style: isAdd ? 'toolDiffAdded' : 'toolDiffRemoved',
      })
    }
  }
  return { added, removed, samples }
}

function presentEdit(block) {
  const args = block.args || {}
  const details = block.result?.details || {}
  const path = shortPath(details.path || args.file_path || args.path || '')
  const diffSource =
    typeof details.diff === 'string'
      ? details.diff
      : Array.isArray(details.perFileResults)
      ? details.perFileResults.map((r) => r?.diff || '').join('\n')
      : ''
  const { added, removed, samples } = parseDiffSummary(diffSource)
  const fileCount = Array.isArray(details.perFileResults)
    ? details.perFileResults.length
    : 0

  const label = [...tag('EDIT', 'warning strong')]
  if (path) label.push(span(path, 'accent'))
  else if (fileCount > 0) label.push(span(`${fileCount} files`, 'accent'))
  else label.push(span('(patch)', 'muted'))

  if (added > 0 || removed > 0) {
    label.push(span('  '))
    if (added > 0) label.push(span(`+${added}`, 'toolDiffAdded'))
    if (added > 0 && removed > 0) label.push(span('/', 'dim'))
    if (removed > 0) label.push(span(`-${removed}`, 'toolDiffRemoved'))
  }

  const rows = samples.map((item) => [
    span('│ ', 'dim'),
    span(`${item.sign} `, item.style),
    span(item.body, item.style),
  ])
  return { compact: { label, rows } }
}

function presentWrite(block) {
  const args = block.args || {}
  const details = block.result?.details || {}
  const path = shortPath(args.file_path || args.path || '')
  const content = typeof args.content === 'string' ? args.content : ''
  const lineCount = content
    ? content.replace(/\r\n?/g, '\n').split('\n').length
    : 0

  const label = [...tag('WRITE', 'syntaxFunction strong')]
  label.push(span(path || '(file)', 'accent'))
  if (lineCount > 0) {
    label.push(
      span(` · ${lineCount} line${lineCount === 1 ? '' : 's'}`, 'dim')
    )
  }
  if (details.madeExecutable) {
    label.push(span(' · +x', 'success'))
  }

  const previewLines = nonEmptyLines(content)
  const rows =
    previewLines.length > 0
      ? [
          [
            span('│ ', 'dim'),
            span(oneLine(previewLines[0], MAX_PREVIEW_LINE), 'muted'),
          ],
        ]
      : []
  return { compact: { label, rows } }
}

function presentRead(block) {
  const args = block.args || {}
  const details = block.result?.details || {}
  const path = shortPath(args.path || args.file_path || '')
  const label = [...tag('READ', 'muted')]
  label.push(span(path || '(file)', 'toolTitle'))
  if (args.offset !== undefined || args.limit !== undefined) {
    const start = args.offset ?? 1
    const end = args.limit !== undefined ? start + args.limit - 1 : ''
    label.push(span(`:${start}${end ? `-${end}` : ''}`, 'dim'))
  } else if (typeof details.totalLines === 'number') {
    label.push(span(` · ${details.totalLines} lines`, 'dim'))
  }
  return { compact: { label, rows: [] } }
}

function presentSearch(block) {
  const args = block.args || {}
  const name = block.toolName
  const badge =
    name === 'grep' || name === 'ast_grep'
      ? 'GREP'
      : name === 'glob'
      ? 'GLOB'
      : 'FIND'
  const query = oneLine(
    String(args.pattern ?? args.query ?? args.glob ?? args.path ?? ''),
    54
  )
  const scope = shortPath(args.path || '')
  const lines = nonEmptyLines(firstText(block.result))

  const label = [...tag(badge, 'dim')]
  if (query) label.push(span(query, 'muted'))
  if (scope && scope !== query) label.push(span(` in ${scope}`, 'dim'))
  if (lines.length > 0) {
    label.push(
      span(` · ${lines.length} hit${lines.length === 1 ? '' : 's'}`, 'dim')
    )
  }
  return { compact: { label, rows: [] } }
}

function presentAgent(block) {
  const args = block.args || {}
  const desc = oneLine(
    String(args.description ?? args.task ?? args.prompt ?? args.id ?? ''),
    MAX_INLINE
  )
  const badge = block.toolName === 'wait' ? 'WAIT' : 'AGENT'
  const label = [...tag(badge, 'customMessageLabel strong')]
  label.push(span(desc || block.toolName, 'text'))
  return { compact: { label, rows: [] } }
}

function presentOtherTool(block) {
  const args = block.args || {}
  const map = {
    todo: ['TODO', 'accent strong'],
    ask: ['ASK', 'customMessageLabel strong'],
    web_search: ['WEB', 'mdLink strong'],
    fetch: ['WEB', 'mdLink strong'],
    lsp: ['LSP', 'syntaxType strong'],
    eval: ['EVAL', 'pythonMode strong'],
    github: ['GH', 'syntaxType strong'],
    debug: ['DBG', 'warning strong'],
  }
  const entry = map[block.toolName]
  if (!entry) return undefined
  const detail = oneLine(
    String(
      args.query ?? args.url ?? args.action ?? args.code ?? args.path ?? ''
    ),
    MAX_INLINE
  )
  const label = [...tag(entry[0], entry[1])]
  if (detail) label.push(span(detail, 'muted'))
  return { compact: { label, rows: [] } }
}

function presentMessage(block) {
  const msg = block.message
  if (!msg || typeof msg !== 'object') return undefined

  if (msg.role === 'bashExecution' || msg.role === 'pythonExecution') {
    if (msg.exitCode && msg.exitCode !== 0) return 'full'
    const isBash = msg.role === 'bashExecution'
    const src = oneLine(isBash ? msg.command : msg.code, MAX_INLINE)
    const label = [
      ...tag(
        isBash ? '!SH' : '$PY',
        isBash ? 'bashMode strong' : 'pythonMode strong'
      ),
      span(src || (isBash ? 'shell' : 'python'), 'text'),
    ]
    if (msg.cancelled) label.push(span(' · cancelled', 'warning'))
    const lines = nonEmptyLines(msg.output || '')
    const rows = lines
      .slice(0, 2)
      .map((line) => [
        span('│ ', 'dim'),
        span(oneLine(line, MAX_PREVIEW_LINE), 'toolOutput'),
      ])
    if (lines.length > 2) {
      rows.push([
        span('│ ', 'dim'),
        span(`… +${lines.length - 2} more lines`, 'dim'),
      ])
    }
    return { compact: { label, rows } }
  }

  if (msg.role === 'custom') {
    const rawType =
      typeof msg.customType === 'string' ? msg.customType : 'NOTE'
    const badge =
      rawType
        .replace(/[^a-z0-9]/gi, '')
        .slice(0, 5)
        .toUpperCase() || 'NOTE'
    const body =
      typeof msg.content === 'string'
        ? msg.content
        : Array.isArray(msg.content)
        ? msg.content
            .map((p) => (typeof p?.text === 'string' ? p.text : ''))
            .join(' ')
        : ''
    const summary = oneLine(body, MAX_INLINE)
    const label = [
      ...tag(badge, 'customMessageLabel strong'),
      span(summary || rawType, 'customMessageText'),
    ]
    return { compact: { label, rows: [] } }
  }

  return undefined
}

export function auraTranscriptPresenter(block) {
  if (!block || typeof block !== 'object') return undefined

  if (block.type === 'toolCall') {
    // Always keep live streaming calls and errors expanded in full cards.
    if (block.isPartial || block.isError) return 'full'
    switch (block.toolName) {
      case 'bash':
        return presentBash(block)
      case 'edit':
      case 'apply_patch':
      case 'ast_edit':
        return presentEdit(block)
      case 'write':
        return presentWrite(block)
      case 'read':
        return presentRead(block)
      case 'grep':
      case 'glob':
      case 'find':
      case 'ast_grep':
        return presentSearch(block)
      case 'task':
      case 'wait':
        return presentAgent(block)
      default:
        return presentOtherTool(block)
    }
  }

  if (block.type === 'message') {
    return presentMessage(block)
  }

  return undefined
}
