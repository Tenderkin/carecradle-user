/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#5F47FF",
        secondary: "#252525",
        third: "#ECEEFF",
        background: "#f8f8ff",
      },
      fontFamily: {
        interMedium: ["interMedium"],
        interRegular: ["inter"],
        interSemiBold: ["interSemiBold"],
        arvoRegular: ["arvoRegular"],
        InterBold: ["InterBold"],
        // ✅ Nunito font mappings
        nunitoRegular: ['nunitoRegular'],
        nunitoMedium: ['nunitoMedium'],
        nunitoSemiBold: ['nunitoSemiBold'],
        nunitoBold: ['nunitoBold']
      },
    },
  },
  plugins: [],
};
