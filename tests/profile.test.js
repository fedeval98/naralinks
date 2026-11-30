import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Load profile data via clean static source parsing / module check without Vite import.meta.env
test('links data uses valid HTTPS URLs, unique IDs, and no client secrets', () => {
  const source = readFileSync(resolve(process.cwd(), 'src/data/profile.js'), 'utf8')

  assert.doesNotMatch(source, /CLIENT_SECRET/i)

  const urlMatches = [...source.matchAll(/url:\s*'(https:\/\/[^']+)'/g)].map((m) => m[1])
  assert.equal(urlMatches.length, 4, 'Expected 4 social links')

  for (const url of urlMatches) {
    const parsed = new URL(url)
    assert.equal(parsed.protocol, 'https:')
  }

  const idMatches = [...source.matchAll(/id:\s*'([^']+)'/g)].map((m) => m[1])
  assert.equal(new Set(idMatches).size, idMatches.length, 'Link IDs must be unique')
})

test('source code never references VITE_CLIENT_SECRET in client files', () => {
  const files = [
    'src/App.vue',
    'src/components/LinkCard.vue',
    'src/components/ProfileHeader.vue',
    'src/composables/useTwitchStatus.js',
    'src/data/profile.js',
  ]

  for (const relPath of files) {
    const content = readFileSync(resolve(process.cwd(), relPath), 'utf8')
    assert.doesNotMatch(
      content,
      /VITE_CLIENT_SECRET|client_secret/i,
      `Secret reference found in client file ${relPath}`,
    )
  }
})
