// Syntax colours for code blocks, drawn from the site's own palette. Every colour here has
// at least 4.5:1 contrast on the code background (#eaecf1 light, #1b1e26 dark).

function theme(name, type, c) {
  return {
    name,
    type,
    colors: { 'editor.background': c.bg, 'editor.foreground': c.text },
    tokenColors: [
      { settings: { foreground: c.text } },
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.comment, fontStyle: 'italic' } },
      {
        scope: ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.control', 'variable.language', 'keyword.operator.new'],
        settings: { foreground: c.keyword },
      },
      { scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'], settings: { foreground: c.string } },
      {
        scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other', 'support.constant'],
        settings: { foreground: c.number },
      },
      { scope: ['entity.name.function', 'support.function', 'variable.function', 'meta.function-call.generic'], settings: { foreground: c.func } },
      {
        scope: ['entity.name.type', 'entity.name.class', 'entity.name.tag', 'support.type', 'support.class', 'entity.other.inherited-class'],
        settings: { foreground: c.type },
      },
      {
        scope: ['entity.other.attribute-name', 'variable.parameter', 'meta.object-literal.key', 'support.type.property-name'],
        settings: { foreground: c.attr },
      },
      { scope: ['punctuation', 'keyword.operator', 'meta.brace'], settings: { foreground: c.punct } },
      { scope: ['markup.heading', 'markup.bold'], settings: { foreground: c.keyword, fontStyle: 'bold' } },
      { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
      { scope: ['markup.inserted'], settings: { foreground: c.string } },
      { scope: ['markup.deleted'], settings: { foreground: c.type } },
    ],
  };
}

export const inkLight = theme('ink-light', 'light', {
  bg: '#eaecf1',
  text: '#171a24',
  comment: '#5b6272',
  keyword: '#2747d0',
  string: '#1f6b3a',
  number: '#9a4a00',
  func: '#6b2fa0',
  type: '#8a1f4f',
  attr: '#3a4bb0',
  punct: '#4a5060',
});

export const inkDark = theme('ink-dark', 'dark', {
  bg: '#1b1e26',
  text: '#e8eaf0',
  comment: '#a0a7b5',
  keyword: '#9db0ff',
  string: '#8fd6a4',
  number: '#f0b67a',
  func: '#d6a8ff',
  type: '#ff9fc4',
  attr: '#b8c6ff',
  punct: '#c3c8d3',
});
