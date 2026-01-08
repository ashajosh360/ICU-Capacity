/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'primary': '#2563EB', // Medical blue (blue-600)
        'primary-50': '#EFF6FF', // Light blue (blue-50)
        'primary-100': '#DBEAFE', // Light blue (blue-100)
        'primary-500': '#3B82F6', // Medium blue (blue-500)
        'primary-600': '#2563EB', // Primary blue (blue-600)
        'primary-700': '#1D4ED8', // Dark blue (blue-700)
        
        // Secondary Colors
        'secondary': '#059669', // Healthcare green (emerald-600)
        'secondary-50': '#ECFDF5', // Light green (emerald-50)
        'secondary-100': '#D1FAE5', // Light green (emerald-100)
        'secondary-500': '#10B981', // Medium green (emerald-500)
        'secondary-600': '#059669', // Secondary green (emerald-600)
        
        // Accent Colors
        'accent': '#DC2626', // Critical alert red (red-600)
        'accent-50': '#FEF2F2', // Light red (red-50)
        'accent-100': '#FEE2E2', // Light red (red-100)
        'accent-500': '#EF4444', // Medium red (red-500)
        'accent-600': '#DC2626', // Accent red (red-600)
        
        // Background Colors
        'background': '#F8FAFC', // Clinical white with blue undertone (slate-50)
        'surface': '#FFFFFF', // Pure white surface (white)
        
        // Text Colors
        'text-primary': '#1E293B', // Deep slate (slate-800)
        'text-secondary': '#64748B', // Medium gray (slate-500)
        
        // Status Colors
        'success': '#16A34A', // Positive status green (green-600)
        'success-50': '#F0FDF4', // Light success (green-50)
        'success-100': '#DCFCE7', // Light success (green-100)
        
        'warning': '#D97706', // Amber warning (amber-600)
        'warning-50': '#FFFBEB', // Light warning (amber-50)
        'warning-100': '#FEF3C7', // Light warning (amber-100)
        
        'error': '#DC2626', // Critical error red (red-600)
        'error-50': '#FEF2F2', // Light error (red-50)
        'error-100': '#FEE2E2', // Light error (red-100)
        
        // Border Colors
        'border': '#E2E8F0', // Minimal border (slate-200)
        'border-light': '#F1F5F9', // Light border (slate-100)
      },
      fontFamily: {
        'heading': ['Inter', 'sans-serif'], // Modern sans-serif for headings
        'body': ['Inter', 'sans-serif'], // Consistent body text
        'caption': ['Inter', 'sans-serif'], // Caption text
        'data': ['JetBrains Mono', 'monospace'], // Monospace for data
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'clinical': '6px', // Contemporary clinical radius
      },
      boxShadow: {
        'clinical': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'clinical-lg': '0 4px 6px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'pulse-critical': 'pulse-critical 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'pulse-critical': {
          '0%, 100%': {
            opacity: '1',
          },
          '50%': {
            opacity: '0.7',
          },
        },
      },
      transitionDuration: {
        '150': '150ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
        '500': '500',
        '1000': '1000',
      },
      minHeight: {
        'touch': '44px', // Minimum touch target for healthcare gloves
      },
      backdropBlur: {
        'clinical': '8px',
      },
      gridTemplateColumns: {
        '13': 'repeat(13, minmax(0, 1fr))',
        '14': 'repeat(14, minmax(0, 1fr))',
        '15': 'repeat(15, minmax(0, 1fr))',
        '16': 'repeat(16, minmax(0, 1fr))',
        '20': 'repeat(20, minmax(0, 1fr))',
        '24': 'repeat(24, minmax(0, 1fr))'
      },
      gridColumn: {
        'span-13': 'span 13 / span 13',
        'span-14': 'span 14 / span 14',
        'span-15': 'span 15 / span 15',
        'span-16': 'span 16 / span 16',
        'span-17': 'span 17 / span 17',
        'span-18': 'span 18 / span 18',
        'span-19': 'span 19 / span 19',
        'span-20': 'span 20 / span 20'
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}