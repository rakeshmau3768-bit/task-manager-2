/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Blue theme palette
        'cf-black': '#ffffff',      // Deep dark blue bg -> Now White for main bg and button text
        'cf-surface': '#ffffff',    // Surface dark blue -> Now White for widgets
        'cf-surface-light': '#f8fafc', // Lighter surface dark blue -> Light gray for inputs/hover
        'cf-border': '#000000',     // Primary border -> Black
        'cf-border-light': '#1e293b', // Secondary border
        'cf-text': '#0f172a',       // Primary text -> Dark text for light theme
        'cf-text-muted': '#475569', // Muted text -> Medium gray
        'cf-primary': '#3b82f6',    // Primary accent (blue)
        'cf-primary-light': '#60a5fa', // Secondary accent (light blue)
        'cf-blue': '#2563eb',       // Blue accent
        'cf-green': '#10b981',      // Green accent
        'cf-purple': '#8b5cf6',     // Purple accent
        'cf-pink': '#ec4899',       // Pink accent
        'cf-red': '#ef4444',        // Red accent
        'cf-yellow': '#f59e0b',     // Yellow accent
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        xs: ['12px', { lineHeight: '16px', letterSpacing: '-0.01em' }],
        sm: ['13px', { lineHeight: '20px', letterSpacing: '-0.005em' }],
        base: ['14px', { lineHeight: '21px' }],
        lg: ['16px', { lineHeight: '24px', letterSpacing: '-0.01em' }],
        xl: ['18px', { lineHeight: '28px', letterSpacing: '-0.01em' }],
        '2xl': ['20px', { lineHeight: '28px', letterSpacing: '-0.01em' }],
        '3xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.02em' }],
        '4xl': ['32px', { lineHeight: '40px', letterSpacing: '-0.02em' }],
      },
      borderRadius: {
        none: '0',
        sm: '4px',
        DEFAULT: '6px',
        md: '6px',
        lg: '8px',
      },
      spacing: {
        px: '1px',
        0.5: '2px',
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        6: '24px',
        8: '32px',
        10: '40px',
        12: '48px',
        16: '64px',
      },
      boxShadow: {
        none: 'none',
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
};
