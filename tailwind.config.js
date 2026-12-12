/** @type {import("tailwindcss").Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  	],
  	theme: {
		container: {
			center: true,
			padding: {
				DEFAULT: "1rem",
				sm: "1.5rem",
				md: "2.5rem",
				lg: "3rem",
			},
		},

		screens: {
			sm: "640px",
			md: "768px",
			lg: "960px",
			xl: "1200px",
		},

		fontFamily: {
			primary: "var(--font-jetbrainsMono)",
			digital: "var(--font-orbitron)",
		},

  		extend: {
  			colors: {
  				primary: "#1c1c22",
  				accent: {
  					DEFAULT: "#00ff99",
  					hover: "#00e187"
  				},
  			},

			keyframes: {
				"accordion-down": {
					from: { height: "0" },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: "0" },
				},
			},

			animation: {
				"accordion-down": " accordion-down 0.2s ease-out ", 
				"accordion-up": " accordion-up 0.2s ease-out ",
			},
  		},
	},
  plugins: [require("tailwindcss-animate")],
};
