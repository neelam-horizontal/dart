const themes = require('./src/theme');
const TOKENS = require('./src/theme/tokens.theme');
const config = require('./src/temp/config');
// set content different if running storybook or not
// prevents unwanted CSS in build
const content = process.env.npm_lifecycle_event.includes('storybook')
  ? ['./src/**/*.{js,ts,jsx,tsx}']
  : [
      './src/pages/**/*.{js,ts,jsx,tsx}',
      './src/helpers/**/*.{js,ts,jsx,tsx}',
      './src/components/**/*.{js,ts,jsx,tsx}',
      './src/*.{js,ts,jsx,tsx}',
    ];

console.log('using developement tailwind');

const appName = config.jssAppName;

module.exports = {
  content: content,
  theme: {
    screens: {
      lg: '1440px',
      md: '996px',
      sm: '576px',
    },
    extend: {
      capsize: {
        fontMetrics: {
          ...TOKENS.typography.capsize.global,
          ...TOKENS.typography.capsize[appName],
        },
        rootLineHeightUnitless: 1,
        rootFontSizePx: {
          default: 16,
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-themer')({
      defaultTheme: themes.default.defaultTheme,
      themes: themes.default.themes,
    }),
    require('@themosaad/tailwindcss-capsize'),
  ],
};
