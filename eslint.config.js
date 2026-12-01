import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import cypress from 'eslint-plugin-cypress';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  cypress.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node, ...globals.jest },
    },
  }
);
