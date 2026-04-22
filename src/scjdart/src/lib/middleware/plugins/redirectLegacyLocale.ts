import { NextRequest, NextResponse } from 'next/server';
import { MiddlewarePlugin } from '..';
import { middlewareHelper } from '../helpers';
import { Debug } from 'lib/debug';

type LanguageMap = { from: string; to: string };

/**
 * Manual mapping of legacy language to new language.
 * This could potentially be dynamic, or could stay hard-coded
 */
const SiteLocaleRedirectMap: Partial<Record<string, LanguageMap[]>> = {
  Ziploc: [
    {
      from: 'en',
      to: 'en-us',
    },
  ],
};

/**
 * This is the redirectLegacyLocalePlugin middleware plugin for Next.js.
 * This will redirect legacy languages to the new language where applicable.
 */
export class RedirectLegacyLocalePlugin implements MiddlewarePlugin {
  // Need to be before multilanguage, but after multisite.
  order = -0.5;

  async exec(req: NextRequest, res?: NextResponse): Promise<NextResponse> {
    let response = res || NextResponse.next();

    const pathname = req.nextUrl.pathname;

    if (middlewareHelper.excludeRoute(pathname)) {
      Debug.multilanguage('skipped (pathname is excluded)', pathname);

      return response;
    }

    if (response?.status > 300 && response?.status < 400) {
      Debug.multilanguage('skipped (redirected)');

      return response;
    }

    // We still want to run this for default language. Intentionally commented out to
    // ensure we don't accidentally add it later
    // if (req.nextUrl.locale !== 'default') {
    //   Debug.multilanguage('skipped (locale is not default)', req.nextUrl.locale);

    //   return response;
    // }

    const site = middlewareHelper.getSite(req, res);

    // If we don't have a locale, that means it's not a supported language, so get it from the path name
    const locale =
      req.nextUrl.locale === 'default'
        ? middlewareHelper.getUrlFirstPart(pathname)
        : req.nextUrl.locale;

    // Find a mapping for the current site and language
    const mapping = SiteLocaleRedirectMap[site.name]?.find((x) => x.from === locale);

    // If we have a mapping
    if (mapping) {
      // If we have an explicit mapping, use that.  Otherwise use the site's default language
      const targetLocale = mapping.to;

      // Only replace if the locale is "default", since otherwise the locale would have already be stripped out
      const redirect =
        req.nextUrl.locale === 'default'
          ? pathname.replace(new RegExp(`^\/${locale}`), targetLocale)
          : pathname;

      const redirectUrl = req.nextUrl.clone();

      redirectUrl.pathname = redirect;
      // If the locale was not "default", we'll need to update it here, but it is safe to always update
      redirectUrl.locale = targetLocale;

      redirectUrl.search = req.nextUrl.search;

      response = NextResponse.redirect(redirectUrl);
    }

    return response;
  }
}
export const redirectLegacyLocalePlugin = new RedirectLegacyLocalePlugin();
