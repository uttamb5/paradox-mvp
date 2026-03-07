/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                "primary": "#0f1729",
                "primary-hover": "#1a2744",
                "accent-baseline": "#3b82f6",
                "accent-stressed": "#f59e0b",
                "accent-accel": "#10b981",
                "background-dark": "#10131c",
                "surface": "#1b1f2d",
                "border-dark": "#252a3a",
            },
            fontFamily: {
                display: ["Inter", "sans-serif"],
            },
            backgroundImage: {
                'glass': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0))',
            }
        },
    },
    plugins: [],
}
