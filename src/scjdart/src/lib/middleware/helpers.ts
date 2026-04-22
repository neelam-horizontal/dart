import { SiteInfo } from '@sitecore-jss/sitecore-jss-nextjs';
import { SiteDomainLocale } from 'lib/graphql-data/domains-query';
import { siteResolver } from 'lib/site-resolver';
import { NextRequest, NextResponse } from 'next/server';
import jssConfig from '../../temp/config';

export const middlewareHelper = {
  SITE_SYMBOL: 'sc_site',

  /**
   * Determines if mode is preview
   * @param {NextRequest} req request
   * @returns {boolean} is preview
   */
  isPreview: (req: NextRequest) => {
    return !!(req.cookies.get('__prerender_bypass') || req.cookies.get('__next_preview_data'));
  },

  excludeRoute: (pathname: string) => {
    return (
      pathname.includes('.') || // Ignore files
      pathname.startsWith('/api/') || // Ignore Next.js API calls
      pathname.startsWith('/sitecore/') || // Ignore Sitecore API calls
      pathname.startsWith('/_next') // Ignore next service calls
    );
  },

  /**
   * Provides used language
   * @param {NextRequest} req request
   * @returns {string} language
   */
  getLanguage: (req: NextRequest) => {
    return req.nextUrl.locale || req.nextUrl.defaultLocale || 'en';
  },

  /**
   * Extract 'host' header
   * @param {NextRequest} req request
   */
  getHostHeader: (req: NextRequest) => {
    return req.headers.get('host')?.split(':')[0];
  },

  /**
   * Get site information.
   * Can not be used in **Preview** mode, since site will not be resolved
   * @param {NextRequest} req request
   * @param {NextResponse} [res] response
   * @returns {SiteInfo} site information
   */
  getSite: (req: NextRequest, res?: NextResponse): SiteInfo => {
    const siteNameCookie = res?.cookies.get(middlewareHelper.SITE_SYMBOL)?.value;

    if (siteNameCookie) return siteResolver.getByName(siteNameCookie);

    const hostname = middlewareHelper.getHostHeader(req) || 'localhost';

    return siteResolver.getByHost(hostname);
  },

  /**
   * Safely extract all headers for debug logging
   * Necessary to avoid middleware issue https://github.com/vercel/next.js/issues/39765
   * @param {Headers} incomingHeaders Incoming headers
   * @returns Object with headers as key/value pairs
   */
  extractDebugHeaders: (incomingHeaders: Headers) => {
    const headers = {} as { [key: string]: string };
    incomingHeaders.forEach((value, key) => (headers[key] = value));
    return headers;
  },
  /**
   * Returns the first part of a url.
   * @example "/en/about-us" returns "en".  "/hello/world" returns "hello"
   * @param pathname The url path
   * @returns the first part of the url.
   */
  getUrlFirstPart: (pathname: string) => {
    return pathname.split('/').filter((x) => x)[0];
  },

  getSiteDomainLocale: (siteName: string, locale?: string) => {
    const siteDomains: SiteDomainLocale[] = jssConfig?.siteDomains
      ? JSON.parse(jssConfig?.siteDomains)
      : [];

    const foundSiteDomain = siteDomains.find(
      (x) =>
        // Find the site matching both sitename and language
        (!locale ||
          (x.locales ?? []).find((l) => l.toLocaleLowerCase() === locale.toLocaleLowerCase())) &&
        x.siteName === siteName
    );

    return foundSiteDomain;
  },
};
