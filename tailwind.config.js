module.exports = {
  content: ['./pages/**/*.{ts,tsx}', './src/**/*.{ts,tsx}', './stories/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5faff',
          100: '#e6f2ff',
          500: '#2563eb'
        },
        ui: {
          bg: '#0b1220',
          panel: '#0f1724',
          muted: '#6b7280'
        }
      },
      borderRadius: {
        'lg-2': '12px'
      }
    }
  },
  plugins: []
}
