/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        dark: {
          100: '#0a0a0a',
          200: '#1a1a1a',
          300: '#2d2d2d',
          400: '#404040',
          500: '#525252'
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'gradient': 'gradient 15s ease infinite',
        'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
        'pulse-fast': 'pulse-fast 2s ease-in-out infinite',
        'bounce-slow': 'bounce 3s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'spin-fast': 'spin 0.5s linear infinite',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'fade-in-down': 'fadeInDown 0.8s ease-out',
        'fade-in-left': 'fadeInLeft 0.8s ease-out',
        'fade-in-right': 'fadeInRight 0.8s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'wave': 'wave 2s linear infinite',
        'sparkle': 'sparkle 3s ease-in-out infinite',
        'particle-float': 'particle-float 8s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}

// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: {
//           50: '#f0fdf4',
//           100: '#dcfce7',
//           200: '#bbf7d0',
//           300: '#86efac',
//           400: '#4ade80',
//           500: '#22c55e',
//           600: '#16a34a',
//           700: '#15803d',
//           800: '#166534',
//           900: '#14532d',
//         },
//         dark: {
//           100: '#0a0a0a',
//           200: '#1a1a1a',
//           300: '#2d2d2d',
//           400: '#404040',
//           500: '#525252'
//         }
//       },
//       animation: {
//         'float': 'float 6s ease-in-out infinite',
//         'gradient': 'gradient 15s ease infinite',
//         'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
//         'pulse-fast': 'pulse-fast 2s ease-in-out infinite',
//         'bounce-slow': 'bounce 3s infinite',
//         'spin-slow': 'spin 3s linear infinite',
//         'spin-fast': 'spin 0.5s linear infinite',
//         'fade-in-up': 'fadeInUp 0.8s ease-out',
//         'fade-in-down': 'fadeInDown 0.8s ease-out',
//         'fade-in-left': 'fadeInLeft 0.8s ease-out',
//         'fade-in-right': 'fadeInRight 0.8s ease-out',
//         'shimmer': 'shimmer 2s linear infinite',
//         'wave': 'wave 2s linear infinite',
//         'sparkle': 'sparkle 3s ease-in-out infinite',
//         'particle-float': 'particle-float 8s ease-in-out infinite',
//         'glow': 'glow 2s ease-in-out infinite',
//       },
//       backdropBlur: {
//         xs: '2px',
//       }
//     },
//   },
//   plugins: [],
// }