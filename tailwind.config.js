/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                purple: {
                    200: '#c4b5fd',
                    400: '#a78bfa',
                },
                pink: {
                    400: '#ec4899',
                },
            },
        },
    },
    plugins: [],
}
