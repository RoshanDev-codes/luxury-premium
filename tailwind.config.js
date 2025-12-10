/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html", // scan index.html in the root
    "./src/**/*.{html,js}", // scan all html/js inside src
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["Xanh Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
