import markdownit from 'markdown-it'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert'
import { describe, it } from 'node:test'
import { generateTests } from './helpers.mjs'

import { bare as emoji_bare, light as emoji_light, full as emoji_full } from '../index.mjs'

// data for integrity check testing
import emojies_shortcuts from '../lib/data/shortcuts.mjs'
import emojies_defs from '../lib/data/full.mjs'
import emojies_defs_light from '../lib/data/light.mjs'

describe('markdown-it-emoji', function () {
  let md = markdownit().use(emoji_full)
  generateTests(fileURLToPath(new URL('fixtures/default', import.meta.url)), md)

  generateTests(fileURLToPath(new URL('fixtures/full.txt', import.meta.url)), md)

  md = markdownit().use(emoji_full, {
    defs: {
      one: '!!!one!!!',
      fifty: '!!50!!'
    },
    shortcuts: {
      fifty: [':50', '|50'],
      one: ':uno'
    }
  })
  generateTests(fileURLToPath(new URL('fixtures/options.txt', import.meta.url)), md)

  md = markdownit().use(emoji_full, { enabled: ['smile', 'grin'] })
  generateTests(fileURLToPath(new URL('fixtures/whitelist.txt', import.meta.url)), md)

  md = markdownit({ linkify: true }).use(emoji_full)
  generateTests(fileURLToPath(new URL('fixtures/autolinks.txt', import.meta.url)), md)

  it('updates inline children once for all emoji replacements', function () {
    const md = markdownit().use(emoji_full)
    let updates = 0

    // Count array replacements without relying on a timing threshold.
    md.core.ruler.before('emoji', 'count_updates', state => {
      const inline = state.tokens[0]
      let children = inline.children

      Object.defineProperty(inline, 'children', {
        get: () => children,
        set (value) {
          children = value
          updates++
        }
      })
    })

    assert.strictEqual(md.renderInline('Hello :)\n:joy:!\n'.repeat(32)), 'Hello 😃\n😂!\n'.repeat(32))
    assert.strictEqual(updates, 1)
  })
})

describe('markdown-it-emoji-light', function () {
  let md = markdownit().use(emoji_light)
  generateTests(fileURLToPath(new URL('fixtures/default', import.meta.url)), md)

  generateTests(fileURLToPath(new URL('fixtures/light.txt', import.meta.url)), md)

  md = markdownit().use(emoji_light, {
    defs: {
      one: '!!!one!!!',
      fifty: '!!50!!'
    },
    shortcuts: {
      fifty: [':50', '|50'],
      one: ':uno'
    }
  })
  generateTests(fileURLToPath(new URL('fixtures/options.txt', import.meta.url)), md)

  md = markdownit().use(emoji_light, { enabled: ['smile', 'grin'] })
  generateTests(fileURLToPath(new URL('fixtures/whitelist.txt', import.meta.url)), md)

  md = markdownit({ linkify: true }).use(emoji_full)
  generateTests(fileURLToPath(new URL('fixtures/autolinks.txt', import.meta.url)), md)
})

describe('markdown-it-emoji-bare', function () {
  let md = markdownit().use(emoji_bare)
  generateTests(fileURLToPath(new URL('fixtures/bare.txt', import.meta.url)), md)

  md = markdownit().use(emoji_bare, {
    defs: {
      one: '!!!one!!!',
      fifty: '!!50!!'
    },
    shortcuts: {
      fifty: [':50', '|50'],
      one: ':uno'
    }
  })
  generateTests(fileURLToPath(new URL('fixtures/options.txt', import.meta.url)), md)
})

describe('integrity', function () {
  it('all shortcuts should exist', function () {
    Object.keys(emojies_shortcuts).forEach(function (name) {
      assert(emojies_defs[name], "shortcut doesn't exist: " + name)
    })
  })

  it('no chars with "uXXXX" names allowed', function () {
    Object.keys(emojies_defs).forEach(function (name) {
      if (/^u[0-9a-b]{4,}$/i.test(name)) {
        throw Error('Name ' + name + ' not allowed')
      }
    })
  })

  it('all light chars should exist', function () {
    const visible = readFileSync(new URL('../support/visible.txt', import.meta.url), 'utf8')

    const available = Object.keys(emojies_defs_light).map(function (k) {
      return emojies_defs_light[k].replace(/\uFE0F/g, '')
    })

    let missed = ''

    Array.from(visible).forEach(function (ch) {
      if (available.indexOf(ch) < 0) missed += ch
    })

    if (missed) {
      throw new Error('Characters ' + missed + ' missed.')
    }
  })
})
