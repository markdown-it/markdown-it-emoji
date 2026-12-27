// Emojies & shortcuts replacement logic.
//
// Note: In theory, it could be faster to parse :smile: in inline chain and
// leave only shortcuts here. But, who care...
//
export default function create_rule (md, emojies, shortcuts, scanRE, replaceRE) {
  const ucm = md.utils.lib.ucmicro
  const ZPCc = new RegExp([ucm.Z.source, ucm.P.source, ucm.Cc.source].join('|'))

  function splitTextToken (text, level, Token) {
    let last_pos = 0
    const nodes = []

    text.replace(replaceRE, function (match, offset, src) {
      let emoji_name
      // Validate emoji name
      if (Object.prototype.hasOwnProperty.call(shortcuts, match)) {
        // replace shortcut with full name
        emoji_name = shortcuts[match]

        // Don't allow letters before any shortcut (as in no ":/" in http://)
        if (offset > 0 && !ZPCc.test(src[offset - 1])) return

        // Don't allow letters after any shortcut
        if (offset + match.length < src.length && !ZPCc.test(src[offset + match.length])) {
          return
        }
      } else {
        emoji_name = match.slice(1, -1)
      }

      // Add new tokens to pending list
      if (offset > last_pos) {
        const token = new Token('text', '', 0)
        token.content = text.slice(last_pos, offset)
        nodes.push(token)
      }

      const token = new Token('emoji', '', 0)
      token.markup = emoji_name
      token.content = emojies[emoji_name]
      nodes.push(token)

      last_pos = offset + match.length
    })

    if (last_pos < text.length) {
      const token = new Token('text', '', 0)
      token.content = text.slice(last_pos)
      nodes.push(token)
    }

    return nodes
  }

  return function emoji_replace (state) {
    const blockTokens = state.tokens
    let autolinkLevel = 0

    for (let j = 0, l = blockTokens.length; j < l; j++) {
      if (blockTokens[j].type !== 'inline') { continue }
      const tokens = blockTokens[j].children
      const replacements = []
      let newTokensLength = tokens.length

      // Scan backwards to preserve the existing autolink handling.
      for (let i = tokens.length - 1; i >= 0; i--) {
        const token = tokens[i]

        if (token.type === 'link_open' || token.type === 'link_close') {
          if (token.info === 'auto') { autolinkLevel -= token.nesting }
        }

        if (token.type === 'text' && autolinkLevel === 0 && scanRE.test(token.content)) {
          const nodes = splitTextToken(token.content, token.level, state.Token)
          replacements.push({ index: i, nodes })
          newTokensLength += nodes.length - 1
        }
      }

      if (replacements.length === 0) { continue }

      // Pop replacements in document order to rebuild the token array just once.
      const newTokens = new Array(newTokensLength)
      let newTokenIndex = 0
      let replacement = replacements.pop()

      for (let i = 0; i < tokens.length; i++) {
        if (replacement && replacement.index === i) {
          for (const node of replacement.nodes) {
            newTokens[newTokenIndex++] = node
          }
          replacement = replacements.pop()
        } else {
          newTokens[newTokenIndex++] = tokens[i]
        }
      }

      blockTokens[j].children = newTokens
    }
  }
};
