import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	{
		// orc-pack files are kept identical to the kit, so lint leaves them alone.
		ignores: [
			'.claude/skills/do/',
			'.claude/skills/fix/',
			'.claude/skills/issues/',
			'.claude/skills/orc/',
			'.claude/skills/orc-review/',
			'.claude/skills/retro/',
			'.claude/skills/shipcheck/',
			'.claude/skills/tiedown/',
			'.claude/skills/triage/',
			'.claude/skills/update-orc/'
		]
	},
	js.configs.recommended,
	ts.configs.recommended,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: {
			// typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
			// see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser
			}
		}
	},
	{
		rules: {
			// The app deploys at the domain root with no base path; plain string
			// hrefs are intentional and resolve() wrapping adds noise.
			'svelte/no-navigation-without-resolve': 'off'
		}
	}
);
