const defaultData = {
  auto: true,
  color: 'brand',
  disabled: false,
  href: undefined,
  label: 'Button',
  loading: false,
  onClick: (): void => console.log('A button was clicked!'),
  ref: null,
  size: 'large',
  tag: 'button',
  target: undefined,
  type: 'filled',
};

export default defaultData;

export const disabled = {
  ...defaultData,
  disabled: true,
};

export const iconLeft = {
  ...defaultData,
  iconLeft: 'thumb_up',
  label: 'Button',
};

export const iconOnly = {
  ...defaultData,
  auto: true,
  iconLeft: 'globe',
  label: undefined,
  title: 'Power On/Off',
};

export const iconRight = {
  ...defaultData,
  iconRight: 'thumb_up',
  label: 'Button',
};

export const loading = {
  ...defaultData,
  loading: true,
  title: 'Loading...',
};

export const outline = {
  ...defaultData,
  type: 'outline',
};

export const text = {
  ...defaultData,
  href: 'https://www.example.com',
  tag: 'a',
  target: '_blank',
  type: 'text',
};
