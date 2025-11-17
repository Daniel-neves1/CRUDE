import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}', // Este é o caminho correto
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}
export default config