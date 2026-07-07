import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#006D92",
          violet: "#00A4C8",
          orange: "#008FB2",
          yellow: "#5FE3F0",
          ink: "#083247",
          body: "#466879",
          paper: "#F7FCFD",
          wash: "#E8F7FA",
          border: "#CBEAF1"
        }
      },
      boxShadow: {
        glow: "0 24px 70px rgba(0, 109, 146, 0.24)",
        orangeGlow: "0 24px 70px rgba(0, 164, 200, 0.20)",
        card: "0 24px 80px rgba(8, 50, 71, 0.10)"
      },
      backgroundImage: {
        "brand-radial":
          "radial-gradient(circle at 20% 20%, rgba(0, 164, 200, 0.20), transparent 32%), radial-gradient(circle at 82% 18%, rgba(0, 109, 146, 0.13), transparent 28%), linear-gradient(135deg, #F7FCFD 0%, #FFFFFF 42%, #E8F7FA 100%)",
        "brand-gradient": "linear-gradient(135deg, #083247 0%, #006D92 45%, #00A4C8 100%)",
        "purple-orange": "linear-gradient(135deg, #006D92 0%, #00B8D6 100%)",
        "purple-pink": "linear-gradient(135deg, #006D92 0%, #00A4C8 100%)"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        aurora: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(0, -18px, 0) scale(1.03)" }
        }
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
        aurora: "aurora 12s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
