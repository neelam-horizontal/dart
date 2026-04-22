// Global
const defaultTheme = require('tailwindcss/defaultTheme');

// Local
import { mergeConfigs } from '../lib/theme-utils';

import TOKENS from './tokens.theme';

const MERGEDTYPOGRAPHY = mergeConfigs(TOKENS.typography.global, TOKENS.typography.Ziploc);
const MERGEDTOKENS = mergeConfigs(TOKENS.global, TOKENS.brands.Ziploc);
const MERGEDCAPSIZECONFIG = mergeConfigs(
  TOKENS.typography.capsize.global,
  TOKENS.typography.capsize.Ziploc
);

const theme = {
  name: 'Ziploc',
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
      ...TOKENS.boxShadow.Ziploc,
    },
    backgroundImage: {
      ...TOKENS.gradients.Ziploc,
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
