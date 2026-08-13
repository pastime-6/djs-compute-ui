/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030407",
        surface: {
          DEFAULT: "#08090E",
          subtle: "#0D0F17",
          card: "#121420",
          hover: "#181B2B",
        },
        cyan: {
          accent: "#00F0FF",
          glow: "rgba(0, 240, 255, 0.35)",
        },
        violet: {
          accent: "#8B5CF6",
          glow: "rgba(139, 92, 246, 0.35)",
        },
        emerald: {
          accent: "#10B981",
          glow: "rgba(16, 185, 129, 0.35)",
        }
      },
      fontFamily: {
        sans: ["Inter", "Geist", "Manrope", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      animation: {
        'marquee': 'marquee 35s linear infinite',
        'marquee-reverse': 'marquee-reverse 35s linear infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(0,240,255,0.2))' },
          '50%': { opacity: '0.9', filter: 'drop-shadow(0 0 25px rgba(0,240,255,0.6))' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at 50% 0%, rgba(0, 240, 255, 0.12) 0%, rgba(139, 92, 246, 0.05) 50%, transparent 80%)',
        'grid-pattern': 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
        'cyan-violet-gradient': 'linear-gradient(135deg, #00F0FF 0%, #8B5CF6 100%)',
      }
    },
  },
  plugins: [],
};
