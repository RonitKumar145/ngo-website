import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#B1123A",
        "primary-dark": "#8F1231",
        "on-primary": "#ffffff",
        "primary-container": "#8F1231",
        "on-primary-container": "#ffffff",

        accent: "#F2C230",
        "accent-dark": "#C99A00",

        navy: "#071F2A",
        "navy-light": "#0B2D3A",

        background: "#FFFFFF",
        "on-background": "#111111",

        surface: "#FFFFFF",
        "surface-container": "#F7F7F5",
        "surface-container-low": "#F7F7F5",
        "surface-container-high": "#ECECEC",
        "surface-variant": "#F7F7F5",
        "on-surface": "#111111",
        "on-surface-variant": "#333333",

        secondary: "#6B7280",
        "on-secondary": "#ffffff",
        tertiary: "#B1123A",

        divider: "#ECECEC",
        outline: "#ECECEC",
        "outline-variant": "#ECECEC",

        error: "#8F1231",
        "on-error": "#ffffff",
      },
      fontFamily: {
        serif: ["var(--font-source-serif)", "serif"],
        sans: ["var(--font-public-sans)", "sans-serif"],
        "headline-lg": ["var(--font-source-serif)", "serif"],
        "headline-lg-mobile": ["var(--font-source-serif)", "serif"],
        "headline-md": ["var(--font-source-serif)", "serif"],
        "headline-sm": ["var(--font-source-serif)", "serif"],
        "body-lg": ["var(--font-public-sans)", "sans-serif"],
        "body-md": ["var(--font-public-sans)", "sans-serif"],
        "nav-link": ["var(--font-public-sans)", "sans-serif"],
        "label-caps": ["var(--font-public-sans)", "sans-serif"],
      },
      fontSize: {
        "headline-lg": ["48px", { lineHeight: "1.2", fontWeight: "600" }],
        "headline-lg-mobile": ["32px", { lineHeight: "1.2", fontWeight: "600" }],
        "headline-md": ["32px", { lineHeight: "1.3", fontWeight: "500" }],
        "headline-sm": ["24px", { lineHeight: "1.4", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "nav-link": ["15px", { lineHeight: "1", fontWeight: "500" }],
        "label-caps": ["12px", { lineHeight: "1", letterSpacing: "0.1em", fontWeight: "600" }],
      },
      spacing: {
        "section-v-desktop": "112px",
        "section-v-mobile": "56px",
        "container-max": "1200px",
        gutter: "24px",
        "margin-mobile": "20px",
      },
      maxWidth: {
        "container-max": "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
