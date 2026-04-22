// Global
import { GetStaticComponentProps, GraphQLRequestClient } from '@sitecore-jss/sitecore-jss-nextjs';
import React, { useEffect, useState } from 'react';

// Lib
import { ComponentProps } from 'lib/component-props';
import { DartComponents } from 'lib/templates/Feature.Dart.model';

// Local
import HeaderDesktop from './HeaderDesktop';
import HeaderMobile from './HeaderMobile';
import HeaderQuery from './Header.graphql';
import config from 'temp/config';

export type HeaderGQLinks = ComponentProps &
  DartComponents.Header &
  DartComponents.HeaderJson & {
    staticProps?: {
      header?: DartComponents.HeaderJson;
    };
  };

const Header = (staticProps: HeaderGQLinks): JSX.Element => {
  const [windowSize, setWindowSize] = useState<number>();

  useEffect(() => {
    // Header smooth scrolling
    const focusElement: HTMLElement | null = document.querySelector('.prod-mode');
    const headerId =
      typeof window !== 'undefined' ? window.document.getElementById('header') : null;
    const skipToMain: HTMLElement | null = document.querySelector('#skipToMain');

    if (headerId?.offsetHeight && headerId?.offsetHeight > 0 && focusElement) {
      focusElement.style.position = 'relative';
      focusElement.style.marginTop = `${headerId?.offsetHeight}px`;

      if (skipToMain) skipToMain.style.marginTop = `-${headerId?.offsetHeight}px`;
    }

    // set the window size
    if (typeof window !== 'undefined') {
      setWindowSize(window.innerWidth);
    }

    const handleResize = () => {
      setWindowSize(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [windowSize]);

  return (
    <>
      <HeaderDesktop {...staticProps} />
      <HeaderMobile {...staticProps} />
    </>
  );
};

export default Header;

export const getStaticProps: GetStaticComponentProps = async (rendering, layoutData) => {
  const graphQLClient = new GraphQLRequestClient(config.graphQLEndpoint, {
    apiKey: config.sitecoreApiKey,
  });
  const result = await graphQLClient.request<unknown>(HeaderQuery, {
    datasource: rendering.dataSource,
    params: rendering.params,
    language: layoutData?.sitecore?.context?.language,
  });
  return {
    staticProps: result,
  };
};
