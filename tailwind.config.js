module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  plugins: [require('daisyui')],
  daisyui: {
    logs: false,
    darkTheme: 'planer-dark',
    themes: [
      {
        'planer-light': {
          primary: '#0f766e', 'primary-content': '#ffffff', secondary: '#475569',
          accent: '#b45309', neutral: '#1e293b',
          'base-100': '#ffffff', 'base-200': '#f1f5f9', 'base-300': '#e2e8f0',
          info: '#0369a1', success: '#4ade80', warning: '#fbbf24', error: '#dc2626',
        },
      },
      {
        'planer-dark': {
          primary: '#2dd4bf', 'primary-content': '#042f2e', secondary: '#94a3b8',
          accent: '#fbbf24', neutral: '#0b1120',
          'base-100': '#1e293b', 'base-200': '#0f172a', 'base-300': '#334155',
          info: '#38bdf8', success: '#4ade80', warning: '#fbbf24', error: '#f87171',
        },
      },
    ],
  },
}
