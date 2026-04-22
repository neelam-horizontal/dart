// Global
const defaultTheme = require('tailwindcss/defaultTheme');

// Local
import { mergeConfigs } from '../lib/theme-utils';

import TOKENS from './tokens.theme';

const MERGEDTYPOGRAPHY = mergeConfigs(TOKENS.typography.global, TOKENS.typography.Autan);
const MERGEDTOKENS = mergeConfigs(TOKENS.global, TOKENS.brands.Autan);
const MERGEDCAPSIZECONFIG = mergeConfigs(
  TOKENS.typography.capsize.global,
  TOKENS.typography.capsize.Autan
);

const theme = {
  name: 'Autan',
  extend: {
    aspectRatio: {
      hero: '21 / 9',
      video: '16 / 9',
      card: '5 / 4',
      picture: '4 / 3',
      snapshot: '3 / 2',
      portrait: '2 / 3',
      square: '1 / 1',
    },
    borderWidth: {
      3: '3px',
    },
    boxShadow: {
      focus: '0px 0px 2px 3px #286EFA',
      ...TOKENS.boxShadow.Autan,
    },
    backgroundImage: {
      ...TOKENS.gradients.Autan,
    },
    ...MERGEDTOKENS,
    ...MERGEDTYPOGRAPHY,
    capsize: {
      fontMetrics: {
        ...MERGEDCAPSIZECONFIG,
      },
      rootLineHeightUnitless: 1,
      rootFontSizePx: {
        default: 16,
      },
    },
  },
};

export default theme;
