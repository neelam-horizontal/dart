import { NextRequest, NextResponse } from 'next/server';
import { MiddlewarePlugin } from '..';
import { middlewareHelper } from '../helpers';
import { Debug } from 'lib/debug';

/**
 * This is the fix URL middleware plugin for Next.js.
 * It is used to replace '%20' with '-' or convert to lowercase URL in Next.js.
 */
export class FixURLsPlugin implements MiddlewarePlugin {
  // Need to be after multisite.
  order = -0.7;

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
    if (pathname.includes('%20') || pathname.search(/[A-Z]/) === 1) {
      const redirectUrl = req.nextUrl.clone();
      redirectUrl.locale = redirectUrl.locale.toLocaleLowerCase();
      redirectUrl.pathname = pathname.replaceAll('%20', '-').toLowerCase();
      req.nextUrl.search.indexOf('?path=') === 0
        ? (redirectUrl.search = '')
        : (redirectUrl.search = req.nextUrl.search);
      response = NextResponse.redirect(redirectUrl);
    }

    return response;
  }
}
export const fixURLsPlugin = new FixURLsPlugin();
