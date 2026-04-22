import autan from './tailwind.brand-autan';
import dart from './tailwind.brand-dart';
import off from './tailwind.brand-off';
import ziploc from './tailwind.brand-ziploc';

const themes = {
  // Apparently this can't be named `default`.
  defaultTheme: dart,
  // If the above is named `default` this for some reason returns undefined, but only on first compile.
  // If you make a change and hot-reload it works fine.
  themes: [autan, dart, off, ziploc],
  Vanilla: dart,
  Autan: autan,
  Off: off,
  Ziploc: ziploc,
};

export default themes;
