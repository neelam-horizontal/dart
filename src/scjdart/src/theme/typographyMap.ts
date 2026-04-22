interface FontMetric {
  weight: string;
  filename: string;
}

interface FontFamily {
  family: string;
  metrics: FontMetric[];
}

interface TypographyMap {
  [key: string]: FontFamily[];
}

// const globalFonts: FontFamily[] = [
//   {
//     family: 'Noto-Sans',
//     metrics: [
//       {
//         weight: '400',
//         filename: 'NotoSans-Regular',
//       },
//       {
//         weight: '600',
//         filename: 'NotoSans-Bold',
//       },
//     ],
//   },
//   {
//     family: 'Noto-Serif',
//     metrics: [
//       {
//         weight: '400',
//         filename: 'NotoSerif-Regular',
//       },
//     ],
//   },
// ];

// const poppins = {
//   family: 'poppins',
//   metrics: [
//     {
//       weight: '600',
//       filename: 'Poppins-SemiBold',
//     },
//     {
//       weight: '700',
//       filename: 'Poppins-Bold',
//     },
//     {
//       weight: '800',
//       filename: 'Poppins-ExtraBold',
//     },
//   ],
// };

const typographyMap: TypographyMap = {
  Global: [],
  Vanilla: [],
  Ziploc: [],
  Off: [],
  Autan: [],
};

export { typographyMap };
