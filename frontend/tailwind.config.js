/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#702ae1',
          dim: '#6411d5',
          container: '#b28cff',
        },
        'on-primary': '#f8f0ff',
        secondary: {
          DEFAULT: '#6e3ac9',
          dim: '#622abd',
          container: '#dcc9ff',
        },
        'on-secondary': '#f8efff',
        'on-secondary-container': '#591eb4',
        tertiary: {
          DEFAULT: '#b00d6a',
          dim: '#9d005d',
          container: '#ff8cbc',
        },
        'on-tertiary': '#ffeff2',
        'on-tertiary-container': '#64003a',
        surface: {
          DEFAULT: '#f5f6f7',
          bright: '#f5f6f7',
          dim: '#d1d5d7',
          low: '#eff1f2',
          lowest: '#ffffff',
          container: '#e6e8ea',
          high: '#e0e3e4',
          highest: '#dadddf',
        },
        'on-surface': '#2c2f30',
        'on-surface-variant': '#595c5d',
        outline: '#757778',
        'outline-variant': '#abadae',
        error: {
          DEFAULT: '#b41340',
          container: '#f74b6d',
        },
        'on-error': '#ffefef',
      },
      fontFamily: {
        manrope: ['Manrope', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        'plus-jakarta': ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'purple-sm': '0 4px 16px rgba(112, 42, 225, 0.06)',
        'purple-md': '0 12px 40px rgba(112, 42, 225, 0.08)',
        'purple-lg': '0 24px 60px rgba(112, 42, 225, 0.12)',
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #702ae1, #6411d5)',
        'primary-gradient-soft': 'linear-gradient(135deg, #702ae1, #b28cff)',
      },
    },
  },
  plugins: [],
}
