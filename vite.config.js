import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/js/campus-app/index.css',
                'resources/js/campus-app/main.tsx',
            ],
            refresh: true,
        }),
        tailwindcss(),
        react(),
    ],
});
