import nextVitals from 'eslint-config-next/core-web-vitals'
import importPlugin from 'eslint-plugin-import'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import tailwindcss from 'eslint-plugin-tailwindcss'

export default [
	...nextVitals,
	...tailwindcss.configs['flat/recommended'],
	{
		plugins: { 'simple-import-sort': simpleImportSort },
		rules: {
			...importPlugin.flatConfigs.recommended.rules,
			...importPlugin.flatConfigs.typescript.rules,
			'react/no-unescaped-entities': ['error', { forbid: ['>', '}'] }],
			'jsx-quotes': ['error', 'prefer-double'],
			'simple-import-sort/imports': 'error',
		},
	},
]
