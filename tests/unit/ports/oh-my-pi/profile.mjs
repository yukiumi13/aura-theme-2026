import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, stat, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { auraTranscriptPresenter } from '../../../../packages/oh-my-pi/presenter.js'
import { syncThemes } from '../../../../packages/oh-my-pi/sync.js'

const root = await mkdtemp(join(tmpdir(), 'omp-aura-profile-'))
const source = join(root, 'source')
const profile = join(root, 'themes')
const name = 'aura-light.json'
const src = join(source, name)
const dst = join(profile, name)
try {
  await mkdir(source)
  await writeFile(src, 'first')
  assert.deepEqual(await syncThemes(source, profile), [])
  const created = await stat(dst)
  assert.deepEqual(await syncThemes(source, profile), [])
  assert.equal((await stat(dst)).mtimeMs, created.mtimeMs)
  await writeFile(src, 'second')
  assert.deepEqual(await syncThemes(source, profile), [])
  assert.equal(await readFile(dst, 'utf8'), 'second')
  await writeFile(dst, 'mine')
  assert.deepEqual(await syncThemes(source, profile), [name])
  assert.equal(await readFile(dst, 'utf8'), 'mine')
  if (process.platform !== 'win32') {
    await rm(dst)
    await symlink(src, dst)
    assert.deepEqual(await syncThemes(source, profile), [name])
  }
  const existing = join(root, 'existing')
  await mkdir(existing)
  await writeFile(join(existing, name), 'second')
  assert.deepEqual(await syncThemes(source, existing), [])
  await writeFile(src, 'third')
  assert.deepEqual(await syncThemes(source, existing), [name])
  assert.equal(await readFile(join(existing, name), 'utf8'), 'second')
} finally {
  await rm(root, { recursive: true, force: true })
}

// Verify structured transcript presenter differentiation and safety invariants.
assert.equal(
  auraTranscriptPresenter({
    type: 'toolCall',
    id: 't1',
    toolName: 'bash',
    args: { command: 'npm test' },
    isPartial: true,
    isError: false,
  }),
  'full'
)
assert.equal(
  auraTranscriptPresenter({
    type: 'toolCall',
    id: 't2',
    toolName: 'edit',
    args: { path: 'src/a.ts' },
    isPartial: false,
    isError: true,
  }),
  'full'
)

const bashRes = auraTranscriptPresenter({
  type: 'toolCall',
  id: 't3',
  toolName: 'bash',
  args: { command: 'npm test' },
  result: { content: [{ type: 'text', text: 'PASS\nall ok\ndone' }], details: { wallTimeMs: 120 } },
  isPartial: false,
  isError: false,
})
assert.equal(bashRes.compact.label[0].t, 'SHELL')
assert.equal(bashRes.compact.label[0].s, 'bashMode strong')
assert.equal(bashRes.compact.rows.length, 3)

const editRes = auraTranscriptPresenter({
  type: 'toolCall',
  id: 't4',
  toolName: 'edit',
  args: { path: 'src/parser.ts' },
  result: { details: { diff: '-1|old\n+1|new' } },
  isPartial: false,
  isError: false,
})
assert.equal(editRes.compact.label[0].t, 'EDIT ')
assert.equal(editRes.compact.label[0].s, 'warning strong')
assert.equal(editRes.compact.rows.length, 2)

const writeRes = auraTranscriptPresenter({
  type: 'toolCall',
  id: 't5',
  toolName: 'write',
  args: { path: 'NOTES.md', content: '# Notes\nhello' },
  result: { details: {} },
  isPartial: false,
  isError: false,
})
assert.equal(writeRes.compact.label[0].t, 'WRITE')
assert.equal(writeRes.compact.label[0].s, 'syntaxFunction strong')
assert.equal(writeRes.compact.rows.length, 1)

const readRes = auraTranscriptPresenter({
  type: 'toolCall',
  id: 't6',
  toolName: 'read',
  args: { path: 'src/parser.ts', offset: 1, limit: 20 },
  result: { details: { totalLines: 20 } },
  isPartial: false,
  isError: false,
})
assert.equal(readRes.compact.label[0].t, 'READ ')
assert.equal(readRes.compact.label[0].s, 'muted')
assert.equal(readRes.compact.rows.length, 0)

assert.equal(auraTranscriptPresenter({ type: 'unknownFutureBlock', id: 'x' }), undefined)
