import type { Config } from "tailwindcss";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                "foreground-muted": "var(--foreground-muted)",
                primary: {
                    DEFAULT: "var(--primary)",
                    glow: "var(--primary-glow)",
                },
                secondary: {
                    DEFAULT: "var(--secondary)",
                    glow: "var(--secondary-glow)",
                },
                accent: {
                    pink: "var(--accent-pink)",
                },
                card: {
                    DEFAULT: "var(--card-bg)",
                    border: "var(--card-border)",
                    hover: "var(--card-hover)",
                },
            },
            fontFamily: {
                sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
            },
            borderRadius: {
                lg: "var(--radius-lg)",
                md: "var(--radius-md)",
                sm: "var(--radius-sm)",
            },
            animation: {
                float: "float 6s ease-in-out infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
        },
    },
    plugins: [],
} satisfies Config;
