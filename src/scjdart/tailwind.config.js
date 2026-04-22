const themes = require('./src/theme');
const config = require('./src/temp/config');

// set content different if running storybook or not
// prevents unwanted CSS in build
const content = process.env.npm_lifecycle_event.includes('storybook')
  ? ['./src/**/*.{js,ts,jsx,tsx}']
  : [
      './src/pages/**/*.{js,ts,jsx,tsx}',
      './src/helpers/**/*.{js,ts,jsx,tsx}',
      './src/components/**/*.{js,ts,jsx,tsx}',
      './src/widgets/**/*.{js,ts,jsx,tsx}',
      './src/*.{js,ts,jsx,tsx}',
    ];

const appName = config.jssAppName;
const theme = !!themes[appName] ? themes[appName] : themes['defaultTheme'];

console.log('using main tailwind');
module.exports = {
  content: content,
  theme: {
    screens: {
      lg: '1440px',
      md: '996px',
      sm: '576px',
    },
    extend: {
      ...theme.extend,
      boxShadow: {
        dropdown: '0px 16px 16px -12px rgba(2, 28, 85, 0.20);',
        ...theme.extend.boxShadow,
      },
    },
    letterSpacing: {
      tighter: '-0.196px',
      cardLarge: '0.576px',
      cardSmall: '-0.384px',
      cardSide: '-0.576px',
      cardSideTighter: '-0.48px',
    },
    aspectRatio: {
      '4/3': '4 / 3',
      auto: 'auto',
    },
  },
  plugins: [require('@tailwindcss/typography'), require('@themosaad/tailwindcss-capsize')],
};
