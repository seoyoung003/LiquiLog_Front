/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: ["'Noto Sans KR'", "sans-serif"],
    },
    extend: {
      fontSize: {
        xs: ["1rem", { lineHeight: "1.4" }], // 10px
        sm: ["1.3rem", { lineHeight: "1.5" }], // 13px
        base: ["1.6rem", { lineHeight: "1.5" }], // 16px
        xl: ["1.8rem", { lineHeight: "1.4" }], // 18px
        "2xl": ["2rem", { lineHeight: "1.3" }], // 20px
      },
      spacing: {
        1: "0.4rem",
        2: "0.8rem",
        3: "1.2rem",
        4: "1.6rem",
        6: "2.4rem",
        8: "3.2rem",
      },
      colors: {
        primary: {
          DEFAULT: "#477AE8",
          active: "#3B6BD2",
        },
        neutral: {
          DEFAULT: "#EEEEEE", // 배경 또는 기본톤
        },
        secondary: {
          DEFAULT: "#8D8888", // 보조색
        },

        action: {
          inactive: "#D2CECE",
          active: "#EF9C28",
        },

        input: {
          background: "#F2F2F2",
          placeholder: "#B8B8B8",
          border: "#DDD8D8",
          error: "#CA3131",
        },

        searchinput: {
          background: "#D9D9D9",
          placeholder: "#737373",
          border: "#D9D9D9",
        },
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
      },
      borderRadius: {
        // sm: "1rem",
        md: "1rem",
        // lg: "1.2rem",
      },
    },
  },
  plugins: [],
};
