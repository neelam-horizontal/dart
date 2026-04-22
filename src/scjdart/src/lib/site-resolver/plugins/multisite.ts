import { SiteInfo } from '@sitecore-jss/sitecore-jss-nextjs/site';
import config from 'temp/config';
import { SiteResolverPlugin } from '..';
import { SiteDomainLocale } from 'lib/graphql-data/domains-query';
import { tryParseEnvValue } from '@sitecore-jss/sitecore-jss-nextjs/utils';

const pointOfSale = tryParseEnvValue<Record<string, string>>(
  process.env.NEXT_PUBLIC_CDP_POINTOFSALE,
  { [config.defaultLanguage]: process.env.NEXT_PUBLIC_CDP_POINTOFSALE || '' }
);

class MultisitePlugin implements SiteResolverPlugin {
  exec(sites: SiteInfo[]): SiteInfo[] {
    // Add preloaded sites
    // sites.push(...(JSON.parse(config.sites) as SiteInfo[]));
    const isPreview = !!process.env.IS_PREVIEW_SITE;
    const siteDomains = JSON.parse(config.siteDomains) as SiteDomainLocale[];
    siteDomains.forEach((x) => {
      // Use unshift to ensure these are added before the fallback
      sites.unshift({
        name: x.siteName,
        hostName: isPreview ? x.previewDomain : x.domain,
        language: x.defaultLocale,
        otherLanguages: x.locales ? x.locales : null,
        pointOfSale: pointOfSale,
      });
    });
    return sites;
  }
}

export const multisitePlugin = new MultisitePlugin();
