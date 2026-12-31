import js from '@eslint/js';
import hooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import ts from 'typescript-eslint';

export default ts.config(
  { ignores: ['dist', 'dev-dist', 'src/lib/api.d.ts'] },
  js.configs.recommended,
  ts.configs.recommended,
  hooks.configs.flat['recommended-latest'],
  {
    languageOptions: { globals: globals.browser },
    rules: {
      'max-lines': ['error', { max: 350, skipBlankLines: true, skipComments: true }],
      'no-restricted-globals': ['error', 'alert', 'confirm', 'prompt'],
      'no-restricted-imports': [
        'error',
        { paths: [{ name: 'axios', message: 'Usá `api` de @/lib/api.' }, { name: 'moment', message: 'Usá luxon con @/lib/formato.' }] },
      ],
    },
  },
  { files: ['scripts/**'], languageOptions: { globals: globals.node } },
);
