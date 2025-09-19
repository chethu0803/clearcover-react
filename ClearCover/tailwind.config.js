/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        merriweather: ["Merriweather"],
        oswald: ["Oswald"],
        openSans: ["Open Sans"],
        urbanist: ["Urbanist"],
        poppins: ["Poppins"],
      },
    },
    plugins: [],
  },
};
