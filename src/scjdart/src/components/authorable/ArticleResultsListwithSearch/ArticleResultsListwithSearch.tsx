// Global
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

// Lib
import { ComponentProps } from 'lib/component-props';
import { CardComponents, SearchComponents } from 'lib/templates/Feature.Dart.model';
import { ItemEx } from 'lib/templates/_.Sitecore.Override';

// Local
import ArticleListWithSearchWidget from 'components/ArticleListWithSearch';
import Container from 'components/authorable/Layout/DartContainer/DartContainer';
import { useRealPathName } from 'lib/utils/use-real-pathname';
import {
  GetStaticComponentProps,
  GraphQLRequestClient,
  useSitecoreContext,
} from '@sitecore-jss/sitecore-jss-nextjs';
import config from 'temp/config';
import ArticleListingItemQuery from './ArticleResultsListwithSearch.graphql';
import { ArticleResultsListingItemName } from './ArticleResultsListwithSearch.types';

export type ArticleResultsListProps = ComponentProps &
  SearchComponents.ArticleResultsListWithSearch.ArticleResultsListWithSearch & {
    ArticleResultsListingItem: ArticleResultsListingItemName;
  };

export type Badge = ItemEx & CardComponents.ProductCard.Badge;

const ArticleResultsListwithSearch = (props: ArticleResultsListProps): JSX.Element => {
  const [count, setCount] = useState(0);
  const { sitecoreContext } = useSitecoreContext();
  const router = useRouter();
  const path = useRealPathName();

  useEffect(() => {
    setCount((c) => c + 1);
  }, [router]);

  if (!props?.fields) return <></>;

  const ArticleResultsData = {
    resultsPerPage: props?.fields?.resultsPerPage,
    noSearchResult: props?.fields?.noSearchResult,
    filterLabel: props?.fields?.filterLabel,
    sortLabel: props?.fields?.sortLabel,
    filterButtonLabel: props?.fields?.filterButtonLabel,
    sortByLabel: props?.fields?.sortByLabel,
    listingPageName:
      sitecoreContext?.route?.templateId === '75873e02-6de2-467f-bce6-1ec481e48829'
        ? sitecoreContext?.route?.name
        : props?.ArticleResultsListingItem?.layout?.item?.ancestors[0]?.name,
  };

  // Unique id for component
  const id = props?.params?.RenderingIdentifier;

  return (
    <Container>
      <div data-component="layout/articleresultslistwithsearch" id={id ? id : undefined}>
        <div>
          <ArticleListWithSearchWidget
            {...ArticleResultsData}
            key={path + count}
            rfkId={'rfkid_13'}
          />
        </div>
      </div>
    </Container>
  );
};

export const getStaticProps: GetStaticComponentProps = async (_rendering, layoutData) => {
  const graphQLClient = new GraphQLRequestClient(config.graphQLEndpoint, {
    apiKey: config.sitecoreApiKey,
  });
  const replacementString =
    layoutData?.sitecore?.context?.itemPath?.toString().substring(0, 7) || '';
  const currentLanguage = `/${layoutData?.sitecore?.context?.language?.toLocaleLowerCase()}/`;
  const result = await graphQLClient.request<unknown>(ArticleListingItemQuery, {
    routePath:
      replacementString === currentLanguage
        ? layoutData?.sitecore?.context?.itemPath?.toString().replace(replacementString, '/')
        : layoutData?.sitecore?.context?.itemPath,
    language: layoutData?.sitecore?.context?.language,
    site: layoutData?.sitecore?.context?.site?.name,
  });

  return {
    ArticleResultsListingItem: result,
  };
};

export default ArticleResultsListwithSearch;
