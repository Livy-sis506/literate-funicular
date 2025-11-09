/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "../templates/**/*.html",
    "../templates/**/*.j2",
    "../*.py",
    "src/**/*.{jsx,js}",
  ],
  theme: {
    extend: {
      animation: {
        'spin-once': 'spin-once 0.6s ease-in-out',
      },
      keyframes: {
        'spin-once': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
};
