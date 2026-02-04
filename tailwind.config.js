/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'matte-black': '#121212',
                'concrete-grey': '#808080',
                'clinical-white': '#FFFFFF',
            },
            fontFamily: {
                'brutalist': ['Inter', 'Archive', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
