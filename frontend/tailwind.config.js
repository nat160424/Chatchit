/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['"Baloo Bhaijaan 2"', 'cursive'],
        bangers: ['"Bangers"', 'system-ui'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        sm: '0.5rem',
        DEFAULT: '0.75rem',
        md: '0.875rem',
        lg: '1rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.75rem',
        message: '1.125rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgb(15 23 42 / 0.04), 0 1px 3px rgb(15 23 42 / 0.06)',
        card: '0 4px 20px rgb(15 23 42 / 0.06)',
        elevated: '0 8px 32px rgb(15 23 42 / 0.08)',
        sidebar: '4px 0 24px rgb(15 23 42 / 0.04)',
        'sidebar-dark': '-4px 0 24px rgb(0 0 0 / 0.25)',
        input: '0 0 0 3px rgb(var(--color-accent-rgb) / 0.22)',
        'input-dark': '0 0 0 3px rgb(var(--color-accent-rgb) / 0.35)',
        message: '0 2px 8px rgb(15 23 42 / 0.06)',
        'message-dark': '0 2px 12px rgb(0 0 0 / 0.2)',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      colors: {
        page: 'rgb(var(--color-page-rgb) / <alpha-value>)',
        surface: 'rgb(var(--color-surface-rgb) / <alpha-value>)',
        elevated: 'rgb(var(--color-elevated-rgb) / <alpha-value>)',
        chat: 'rgb(var(--color-chat-rgb) / <alpha-value>)',
        ink: 'rgb(var(--color-ink-rgb) / <alpha-value>)',
        'ink-muted': 'rgb(var(--color-ink-muted-rgb) / <alpha-value>)',
        line: 'rgb(var(--color-line-rgb) / <alpha-value>)',
        accent: 'rgb(var(--color-accent-rgb) / <alpha-value>)',
        'accent-hover': 'rgb(var(--color-accent-hover-rgb) / <alpha-value>)',
        'accent-muted': 'rgb(var(--color-accent-muted-rgb) / <alpha-value>)',
        coral: 'rgb(var(--color-coral-rgb) / <alpha-value>)',
        'coral-hover': 'rgb(var(--color-coral-hover-rgb) / <alpha-value>)',
        'coral-soft': 'rgb(var(--color-coral-soft-rgb) / <alpha-value>)',
        danger: 'rgb(var(--color-danger-rgb) / <alpha-value>)',
        success: 'rgb(var(--color-success-rgb) / <alpha-value>)',
        warning: 'rgb(var(--color-warning-rgb) / <alpha-value>)',
        info: 'rgb(var(--color-info-rgb) / <alpha-value>)',
        overlay: 'rgb(var(--color-overlay-rgb) / <alpha-value>)',
        'bubble-ai': 'rgb(var(--color-bubble-ai-rgb) / <alpha-value>)',
        'bubble-user': 'rgb(var(--color-bubble-user-rgb) / <alpha-value>)',
        'bubble-user-text': 'rgb(var(--color-bubble-user-text-rgb) / <alpha-value>)',
        'bubble-ai-text': 'rgb(var(--color-bubble-ai-text-rgb) / <alpha-value>)',
        'row-active': 'rgb(var(--color-row-active-rgb) / <alpha-value>)',
        'row-hover': 'rgb(var(--color-row-hover-rgb) / <alpha-value>)',
      },
      backgroundImage: {
        'page-gradient':
          'linear-gradient(165deg, rgb(var(--color-page-rgb)) 0%, rgb(var(--color-chat-rgb)) 55%, rgb(var(--color-page-rgb)) 100%)',
        'auth-gradient':
          'linear-gradient(145deg, rgb(var(--color-chat-rgb)) 0%, rgb(var(--color-page-rgb)) 45%, rgb(var(--color-accent-muted-rgb) / 0.35) 100%)',
      },
    },
  },
  plugins: [],
};
