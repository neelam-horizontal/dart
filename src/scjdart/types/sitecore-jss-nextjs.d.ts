// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { LayoutServiceContext, ImageField, Field } from '@sitecore-jss/sitecore-jss-nextjs';
// eslint-disable-next-line @typescript-eslint/no-unused-vars

declare module '@sitecore-jss/sitecore-jss-nextjs' {
  interface LayoutServiceContext {
    gtmDetails?: { gtmId: string; parameters: string };
    hrefLangs?: HrefLangItem[];
    youTubeURL?: {
      youTubeURL: string;
    };
    siteFavIcon?: {
      value: {
        src: string;
      };
    };
    siteFavIconPreview?: {
      value: {
        src: string;
      };
    };
    integrationMikMak?: {
      isMikMak: string;
      appID: string;
      mikMakPdpWidgetID: string;
      mikMakProductListWidgetID: string;
    };
    integrationEvidon?: {
      isAdimoMultiTouchpoint?: '1' | undefined;
      isAdimoPriceFirst?: '1' | undefined;
    };
    powerReviews?: {
      enablePowerReviews: '1' | undefined;
      merchantID: string;
      merchantGroupID: string;
      powerReviewsApiKey: string;
      writeAReviewPage: string;
      locale?: string;
    };
  }
}
