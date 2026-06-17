/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './pages/**/*.{vue,js,ts}',
    './app.vue'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0a',
        'ink-soft': '#6b6b6b',
        line: '#e7e7e7',
        noir: '#0c0c0c',
        card: '#101010',
        lime: '#c8f542',
        pink: '#ff2d7e'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      // fluid display sizes used across the site
      fontSize: {
        hero: ['clamp(140px, 33vw, 500px)', { lineHeight: '0.8', letterSpacing: '-0.04em' }],
        mega: ['clamp(56px, 8vw, 118px)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        huge: ['clamp(54px, 8vw, 120px)', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        logo: ['clamp(60px, 12vw, 160px)', { lineHeight: '0.8', letterSpacing: '-0.04em' }],
        h2: ['clamp(40px, 5.4vw, 72px)', { lineHeight: '0.96', letterSpacing: '-0.035em' }],
        spec: ['clamp(22px, 2.4vw, 30px)', { lineHeight: '1.1', letterSpacing: '-0.02em' }]
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.16, 1, 0.3, 1)'
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'none' }
        },
        houseIn: {
          '0%': { opacity: '0', transform: 'translateX(-50%) translateY(60px) scale(1.04)' },
          '100%': { opacity: '1', transform: 'translateX(-50%) translateY(0) scale(1)' }
        }
      },
      animation: {
        rise: 'rise 1s cubic-bezier(0.16,1,0.3,1) forwards',
        houseIn: 'houseIn 1.3s cubic-bezier(0.16,1,0.3,1) 0.3s forwards'
      }
    }
  },
  plugins: []
}
