import { fixupPluginRules } from '@eslint/compat';
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import es5Plugin from 'eslint-plugin-es5';
import importPlugin from 'eslint-plugin-import-x';
import globals from 'globals';

// Eslint-plugin-es5 still calls context.getSourceCode(), which ESLint 10 removed: fixupPluginRules shims it back.
var es5 = fixupPluginRules(es5Plugin);

export default [
  { ignores: ['dist/'] },
  js.configs.recommended,
  {
    plugins: { es5: es5, import: importPlugin },
    rules: es5Plugin.configs['no-es2015'].rules,
  },
  prettier,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: Object.assign({}, globals.browser, globals.node),
    },
    rules: {
      'capitalized-comments': ['warn', 'always', { ignorePattern: 'context,?$|drag,?$|theme,?$|theme,//</hidden>|locale,?$|localeImport' }],
      'es5/no-es6-methods': 'off',
      'es5/no-es6-static-methods': ['error', { exceptMethods: ['Object.assign'] }],
      'es5/no-modules': 'off',
      'import/order': ['warn', { alphabetize: { order: 'asc', caseInsensitive: true } }],
      'one-var': ['warn', 'never'],
      'sort-imports': ['warn', { ignoreCase: true, ignoreDeclarationSort: true }],
    },
  },
];
