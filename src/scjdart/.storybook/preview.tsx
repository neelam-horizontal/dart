// Global
import type { Preview } from '@storybook/react';
import { themes } from '@storybook/theming';
import { defaultConfig } from 'tailwind-variants';
// Lib
import { ALL_THEMES } from '../src/lib/context/ThemeContext';

// Local
import 'assets/styles/global.css';
import { componentGlobalWrapper, componentThemeWrapper, i18nWrapper } from './decorators';
import { default as projectThemes } from '../src/theme';

// SEE: https://stackoverflow.com/a/76376770
defaultConfig.twMerge = false;

const preview: Preview = {
  globalTypes: {
    rtlDirection: {
      defaultValue: false,
    },
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: projectThemes.defaultTheme.name,
      toolbar: {
        icon: 'paintbrush',
        items: ALL_THEMES,
        showName: false,
        dynamicTitle: false,
      },
    },
  },
  parameters: {
    actions: {},
    backgrounds: {
      default: 'Light',
      values: [
        { name: 'Light', value: '#ffffff' },
        { name: 'Dark', value: '#191b1c' },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    darkMode: {
      classTarget: 'body',
      stylePreview: true,
    },
    docs: {
      theme: themes.light,
    },
    rtlDirection: {
      autoLocales: ['ar'],
      reload: true,
    },
  },
};

export const decorators = [componentGlobalWrapper, componentThemeWrapper, i18nWrapper];

export default preview;
