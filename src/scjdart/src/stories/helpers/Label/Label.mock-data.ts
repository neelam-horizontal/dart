import { ColorTypes } from 'helpers/Label/Label';

export type BackgroundColors = 'bg-[#ffffff]' | 'bg-[#191b1c]';

const defaultData = {
  className: '',
  color: 'color' as ColorTypes,
};

export const label = {
  ...defaultData,
  text: {
    value: 'Label',
  },
};

export const linkLabel = {
  ...defaultData,
  link: {
    value: {
      href: 'javascript:void(0)',
      text: 'Label',
      title: 'Go to all Labels',
    },
  },
};

export default defaultData;
