import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/**'] },
  js.configs.recommended,
  {
    files: ['public/**/*.js'],
    languageOptions: { sourceType: 'script', globals: globals.browser },
  },
  {
    files: ['server/**/*.js', 'test/**/*.js'],
    languageOptions: { sourceType: 'module', globals: globals.node },
  },
];