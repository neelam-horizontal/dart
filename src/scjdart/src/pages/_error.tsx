import { ComponentPropsContext, SitecoreContext } from '@sitecore-jss/sitecore-jss-nextjs';
import { SitecorePageProps } from 'lib/page-props';
import { getPublicUrl } from 'lib/utils/public-url-utils';
import { NextPage } from 'next';
//import FallbackServerError from 'src/FallbackServerError';
import Layout from 'src/Layout';
import { componentBuilder } from 'temp/componentBuilder';

/**
 * NOTE: This appears to be needed in addition to the `500.tsx` page.  With just the 500.tsx page we see the custom error render
 * then get replaced with a generic client-side error message.
 *
 * Rendered for 500 errors on both server and client. Used only in Production mode.
 * @link https://nextjs.org/docs/advanced-features/custom-error-page#more-advanced-error-page-customizing
 */
const ErrorPage: NextPage<SitecorePageProps> = ({ componentProps, layoutData }) => {
  // If we don't have "_500" page defined in Sitecore
  if (!layoutData?.sitecore?.route) {
    return null;
  }

  return (
    <ComponentPropsContext value={componentProps}>
      <SitecoreContext
        componentFactory={componentBuilder.getComponentFactory()}
        layoutData={layoutData}
      >
        <Layout layoutData={layoutData} headLinks={null} />
      </SitecoreContext>
    </ComponentPropsContext>
  );
};

// NOTE: Even though the docs for `getInitialProps` says:
// "Good to know: getInitialProps is a legacy API. We recommend using getStaticProps or getServerSideProps instead.""
// This is still required for the _error page.  Using getStaticProps results in a client-side error.
ErrorPage.getInitialProps = async ({}) => {
  const baseUrl = getPublicUrl(true);
  // Fetch the layout data for the error page
  const clientProps = await fetch(`${baseUrl}/api/error/fetch-error`);
  const props = clientProps.json();
  return props;
};

export default ErrorPage;
