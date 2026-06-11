export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "dark-card-blue": "#1c2a3a",
      },
      fontFamily: {
        sans: ["-apple-system","BlinkMacSystemFont",'"SF Pro Display"','"SF Pro Text"','"Helvetica Neue"',"Arial","sans-serif"],
        mono: ['"SF Mono"','"JetBrains Mono"','"Fira Mono"',"monospace"],
      },
      borderRadius: {
        pill: "9999px",
      },
      boxShadow: {
        "glow-blue":  "0 0 20px rgba(0,113,227,0.2)",
        "glow-green": "0 0 16px rgba(48,209,88,0.2)",
      },
      animation: {
        "fade-in":   "fadeIn 0.4s ease-out",
        "slide-up":  "slideUp 0.4s cubic-bezier(.16,1,.3,1)",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn:   { from:{opacity:"0"}, to:{opacity:"1"} },
        slideUp:  { from:{opacity:"0",transform:"translateY(16px)"}, to:{opacity:"1",transform:"translateY(0)"} },
        pulseDot: { "0%,100%":{opacity:"1",transform:"scale(1)"}, "50%":{opacity:".5",transform:"scale(.85)"} },
      },
      letterSpacing: {
        display:  "-0.025em",
        headline: "-0.018em",
        body:     "-0.012em",
      },
    },
  },
  plugins: [],
};
