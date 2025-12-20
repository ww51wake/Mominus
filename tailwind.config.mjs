/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Main brand color for tags, highlights, and primary actions
                brand: {
                    DEFAULT: '#F26B3A',
                    50: '#FEF2EE',
                    100: '#FDE6DE',
                    500: '#F26B3A', // Base
                    600: '#D94E1D', // Hover state
                },
                accent: {
                    light: '#EA580C',
                    dark: '#F97316',
                },
            },
            fontFamily: {
                serif: ['Playfair Display', 'Georgia', 'serif'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
            },
            typography: {
                DEFAULT: {
                    css: {
                        maxWidth: '65ch',
                        lineHeight: '1.75',
                    },
                },
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}
