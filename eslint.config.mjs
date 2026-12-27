import neostandard from 'neostandard'

export default [
  ...neostandard(),
  {
    ignores: ['dist/**', 'coverage/**', 'lib/data/light.mjs', 'lib/data/full.mjs']
  },
  {
    rules: {
      camelcase: 'off'
    }
  },
  {
    files: ['lib/**', 'index.mjs'],
    languageOptions: { ecmaVersion: 2015 }
  }
]
