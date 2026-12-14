import {mergeConfig} from 'vite';
import {defineConfig} from 'vitest/config';

import viteConfig from './vite.config.ts';

export default mergeConfig(viteConfig, defineConfig({
    test: {
        environment: 'jsdom',
        environmentOptions: {
            jsdom: {
                url: 'http://localhost/'
            }
        },
        include: ['src/**/*.test.{ts,tsx}'],
        restoreMocks: true,
        setupFiles: './src/test/setup.ts'
    }
}));