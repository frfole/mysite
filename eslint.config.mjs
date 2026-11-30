// @ts-check

import eslintPluginAstro from 'eslint-plugin-astro';
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import stylistic from '@stylistic/eslint-plugin';

export default defineConfig({
    extends: [
        js.configs.recommended,
        tseslint.configs.recommended,
        eslintPluginAstro.configs.recommended,
    ],
    plugins: {
        '@stylistic': stylistic
    },
    rules: {
        'no-duplicate-imports': 'error',
        'no-unmodified-loop-condition': 'error',
        'no-use-before-define': 'error',
        'dot-notation': 'error',
        'eqeqeq': ['error', 'always', {'null': 'ignore'}],
        'no-param-reassign': 'error',
        '@stylistic/quotes': ['warn', 'single'],
        '@stylistic/semi': ['error', 'always']
    }
});
