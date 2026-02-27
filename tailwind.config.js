/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                gym: {
                    dark: '#0f172a',
                    light: '#f8fafc',
                    accent: '#e11d48',
                    accentHover: '#be123c',
                    gray: '#334155'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 10px 40px -10px rgba(0,0,0,0.08)',
                'premium': '0 20px 40px -15px rgba(225, 29, 72, 0.2)',
            }
        },
    },
    plugins: [],
}
