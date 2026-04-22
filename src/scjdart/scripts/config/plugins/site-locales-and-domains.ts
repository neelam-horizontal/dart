import domainsQuery, { SiteDomainLocale } from 'lib/graphql-data/domains-query';
import { ConfigPlugin, JssConfig } from '..';
import packageConfig from 'package.json';
/**
 * This plugin will set the "siteLocales" config prop.
 */
class SiteLocalesAndDomainsPlugin implements ConfigPlugin {
  order = 12;

  async exec(config: JssConfig) {
    const appName = process.env.JSS_APP_NAME ?? packageConfig.config.appName;

    let domainData: SiteDomainLocale[] = [];

    // disable this request when Sitecore is building the internal editing host since the internal editing host is not able to make graph ql calls.
    if (!process.env.DISABLE_SSG_FETCH) {
      const domainsGqlData = await domainsQuery(appName);

      console.log('domainsQuery(appName)', appName, domainsGqlData);
      domainData = domainsGqlData;
    }

    console.log('Config Domains: ');
    console.log(JSON.stringify(domainData));

    return Object.assign({}, config, {
      siteDomains: JSON.stringify(domainData),
    });
  }
}

export const siteLocalesAndDomainsPlugin = new SiteLocalesAndDomainsPlugin();
