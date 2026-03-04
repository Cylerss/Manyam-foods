/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				'primary-green': '#76e037',
				'accent-orange': '#c85a3a',
				'light-bg': '#ffffff',
				'card-bg': '#f9fdf7',
				'light-cream': '#fdfbf7',
				'dark-text': '#1a1a1a',
				'gray-text': '#666666',
				'dark-footer': '#151e13',
				'border-color': '#e8f0e5',
			},
			fontFamily: {
				inter: ['Inter', 'sans-serif'],
			},
		},
	},
	plugins: [],
};
