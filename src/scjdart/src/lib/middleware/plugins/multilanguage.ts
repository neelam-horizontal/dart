import { NextRequest, NextResponse } from 'next/server';
import { MiddlewarePlugin } from '..';
import pkg from 'package.json';
import { middlewareHelper } from '../helpers';
import { Debug } from 'lib/debug';
import { SiteInfo } from '@sitecore-jss/sitecore-jss-nextjs';

// const Debug = {
//   multilanguage: console.log,
// };

/**
 * This is the multilanguage middleware plugin for Next.js.
 * It is used to enable multilanguage in Next.js.
 *
 * Based on the detected language, if it's `default`, the `MultilanguageMiddleware` will
 *  1. Determine the default language for the site.
 *  2. Rewrite the response to the specific affiliate.
 *  3. Set the `NEXT_LOCALE` cookie.
 */
export class MultilanguagePlugin implements MiddlewarePlugin {
  // Need to be before redirects but after others
  order = 0; //Number.MAX_SAFE_INTEGER;

  async exec(req: NextRequest, res?: NextResponse): Promise<NextResponse> {
    let response = res || NextResponse.next();

    const pathname = req.nextUrl.pathname;

    Debug.multilanguage('multilanguage middleware start: %o', {
      pathname,
      locale: req.nextUrl.locale,
    });

    if (middlewareHelper.excludeRoute(pathname)) {
      Debug.multilanguage('skipped (pathname is excluded)', pathname);

      return response;
    }

    if (response?.status > 300 && response?.status < 400) {
      Debug.multilanguage('skipped (redirected)');

      return response;
    }

    if (req.nextUrl.locale !== 'default') {
      Debug.multilanguage('skipped (locale is not default)', req.nextUrl.locale);

      return response;
    }

    const localeCookie = req.cookies.get('NEXT_LOCALE')?.value;

    const site = middlewareHelper.getSite(req, res);

    let locale = (localeCookie || site.language || pkg.config.language).toLocaleLowerCase();

    const siteHasLocale = !!middlewareHelper.getSiteDomainLocale(site.name, locale);

    if (!siteHasLocale) {
      locale = site.language;
    }

    const redirect = `/${locale}${pathname}`;
    const domain = this.getDomainFromSiteAndLocale(site, locale, req);

    const redirectUrl = req.nextUrl.clone();

    if (domain) {
      redirectUrl.host = domain;
    }
    redirectUrl.pathname = redirect;
    redirectUrl.search = req.nextUrl.search;

    response = NextResponse.redirect(redirectUrl);

    response.cookies.set('NEXT_LOCALE', locale);

    Debug.multilanguage('multilanguage middleware end: %o', {
      rewritePath: redirect,
      locale,
      headers: middlewareHelper.extractDebugHeaders(response.headers),
      cookies: response.cookies,
    });

    return response;
  }

  private getDomainFromSiteAndLocale(site: SiteInfo, locale: string, req: NextRequest) {
    if (req.nextUrl.hostname === 'localhost') {
      return undefined;
    }
    const isPreview = !!process.env.IS_PREVIEW_SITE;

    const foundSiteDomain = middlewareHelper.getSiteDomainLocale(site.name, locale);

    // Use either the live or preview domain as appropriate
    const domain = isPreview ? foundSiteDomain?.previewDomain : foundSiteDomain?.domain;
    return domain;
  }
}

export const multilanguagePlugin = new MultilanguagePlugin();
