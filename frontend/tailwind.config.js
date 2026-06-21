import forms from '@tailwindcss/forms'

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 80px rgba(99, 102, 241, 0.16)',
      },
      backgroundImage: {
        gradientGlare: 'radial-gradient(circle at top, rgba(168, 85, 247, 0.25), transparent 40%)',
      },
    },
  },
  plugins: [forms],
}
