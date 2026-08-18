/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Nền chủ đạo
        canvas: "#FFFFFF",
        surface: "#F5F5F7",
        "surface-strong": "#ECECEF",

        // Xanh kỹ thuật (màu chính, thay #0071e3)
        primary: {
          DEFAULT: "#0A5CA8",
          50: "#EDF5FC",
          100: "#D6E8F8",
          200: "#AECFF0",
          300: "#7CB1E5",
          400: "#3F88CB",
          500: "#1E72B5",
          600: "#0A5CA8",
          700: "#084B88",
          800: "#073D6D",
          900: "#062F54",
        },

        // Màu nhấn an toàn công trường
        accent: "#E67E22",

        // Màu lỗi form
        danger: {
          DEFAULT: "#D92D20",
          50: "#FEF3F2",
          100: "#FEE4E2",
        },

        // Chữ
        ink: "#1D1D1F",
        muted: "#4A4A4E",
        faint: "#86868B",

        // Viền / đường kẻ
        line: "#E5E5E7",
        "line-strong": "#D2D2D7",
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"SF Pro Text"',
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tight: "-0.025em",
        tighter: "-0.04em",
      },
      boxShadow: {
        soft: "0 24px 60px -24px rgba(10, 92, 168, 0.25)",
        card: "0 2px 20px rgba(0, 0, 0, 0.05)",
        "card-hover": "0 18px 40px -18px rgba(10, 92, 168, 0.28)",
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};
