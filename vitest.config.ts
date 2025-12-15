import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		include: ['./tests/**/*.test.ts'],
		globals: true,
		clearMocks: true,
		mockReset: true,
		restoreMocks: true,
		coverage: {
			include: ['src/utils/*.ts', 'src/*.ts'],
			reporter: ['text', 'json', 'html']
		},
		server: {
			deps: {
				inline: ['vscode']
			}
		}
	}
});
