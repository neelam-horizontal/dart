import type { NextApiRequest, NextApiResponse } from 'next';
import { GraphQLRequestClient } from '@sitecore-jss/sitecore-jss-nextjs';
import config from 'temp/config';
import { GraphQLClient, SearchQueryService } from 'lib/search-service';
import { siteResolver } from 'lib/site-resolver';
import { ProductAndArticleComponent } from 'lib/templates/Feature.Dart.model';
import { stripHtml } from 'lib/utils/regex';

type _NameAndTemplate = {
  name: string;
  template: {
    name: string;
  };
};

export type RawStartItemGqlData = {
  layout: {
    item: {
      id: string;
      path: string;
    };
  };
};

export type RawGqlData = {
  url: { url: string };
  productData: {
    targetItem: {
      id: string;
      productID: {
        jsonValue: {
          value: string;
        };
      };
      variantItems: {
        jsonValue: ProductAndArticleComponent.ProductInformation.VariantInformation[];
      };
      ean: {
        jsonValue: {
          value: string;
        };
      };
      headline: {
        jsonValue: {
          value: string;
        };
      };
      variant: {
        jsonValue: {
          value: string;
        };
      };
      primaryImage: {
        src: string;
      };
      productline: {
        jsonValue: {
          value: string;
        };
      };
      description: {
        jsonValue: {
          value: string;
        };
      };
      brand: string;
      ancestors: _NameAndTemplate[];
    };
  };
};

type ProductData = {
  id: string;
  gtin?: string;
  title: string;
  brand?: string;
  variant?: string;
  image_link?: string;
  product_url?: string;
  product_line?: string;
  description: string;
  category?: string;
  subCategory?: string;
};

const mikMakProductFeed = async (_req: NextApiRequest, res: NextApiResponse): Promise<void> => {
  res.setHeader('Content-Type', 'text/json');

  const hostName = _req.headers['host']?.split(':')[0] || 'localhost';
  const site = siteResolver.getByHost(hostName);
  const lang = (_req.query['lang'] as string) || site?.language;

  let gqlEndpoint = config.graphQLEndpoint;
  if (process.env.IS_PREVIEW_SITE === 'true') {
    gqlEndpoint = config.graphQLEndpoint + `?sc_lang=${lang}`;
  }
  const graphQLClient = new GraphQLRequestClient(gqlEndpoint, {
    apiKey: config.sitecoreApiKey,
  });

  const startItemLookup = await graphQLClient.request<RawStartItemGqlData>(startItemQuery, {
    language: lang,
    site: site?.name,
  });
  const startItem = startItemLookup.layout?.item?.id;

  const searchService = new SearchQueryService<RawGqlData>(graphQLClient as GraphQLClient);

  const results = await searchService.fetch(query, {
    language: lang,
    rootItemId: startItem, // 'EEC189D3139348448DE01BBB66875517',
    templates: 'E3396219CDFA4F7BB6E808EC87ED410B',
  });

  const productList: ProductData[] = [];

  results.forEach((data) => {
    const list = data?.productData?.targetItem?.ancestors;
    // get the brand from the from one of the products parent items. the categories can be retrieved in a similar way:
    const categories = list
      .filter((x) => x?.template.name === 'Category')
      .map((x) => x?.name)
      ?.reverse();
    const brandList = list.filter((x) => x?.template.name === 'Brand').map((x) => x?.name);
    const brand = brandList.length ? brandList[0] : '';
    const categoryValue = categories.length > 0 ? categories[0] : '';
    const subCategoryValue = categories.length > 1 ? categories[1] : '';
    if (data?.productData?.targetItem?.variantItems !== undefined) {
      data?.productData?.targetItem?.variantItems?.jsonValue.forEach((varItem) => {
        const varItemName = varItem?.fields?.name?.value ? varItem?.fields?.name?.value : '';
        let title = data?.productData?.targetItem?.headline?.jsonValue?.value + ' ' + varItemName;
        // remove sup tags since Mik Mak is displaying encoded html instead of raw html in title field.
        const strippedTitle = stripHtml(title)?.trim();
        title = strippedTitle ? strippedTitle : title;

        const product: ProductData = {
          id:
            data?.productData?.targetItem?.productID?.jsonValue?.value !== ''
              ? data?.productData?.targetItem?.productID?.jsonValue?.value
              : data?.productData?.targetItem?.id,
          gtin: varItem?.fields?.ean?.value,
          title: title,
          brand: brand,
          image_link: varItem?.fields?.image?.value?.src,
          product_url: data?.url.url,
          product_line: data?.productData?.targetItem?.productline?.jsonValue?.value,
          description: data?.productData?.targetItem?.description?.jsonValue?.value,
          category: categoryValue,
          subCategory: subCategoryValue,
        };
        if (product.gtin && !productList.find((e) => e.gtin === product.gtin)) {
          productList.push(product);
        }
      });
    }
  });

  return res.status(200).send(productList);
};

const startItemQuery = /* GraphQL */ `
  query StartItemQuery($language: String!, $site: String!) {
    layout(language: $language, site: $site, routePath: "/") {
      item {
        id
        path
      }
    }
  }
`;

const query = /* GraphQL */ `
  query ProductQuery(
    $language: String!
    $rootItemId: String!
    $templates: String!
    $after: String!
  ) {
    search(
      where: {
        AND: [
          { name: "_language", value: $language, operator: EQ }
          { name: "_path", value: $rootItemId }
          { name: "_templates", value: $templates }
        ]
      }
      first: 50
      after: $after
    ) {
      pageInfo {
        endCursor
        hasNext
      }
      results {
        url {
          url
        }
        productData: field(name: "productInformation") {
          ... on LookupField {
            targetItem {
              ... on ProductInformation_a8fc2706d01c425887aa3016a9f2d74d {
                id
                productID {
                  jsonValue
                }
                variantItems {
                  jsonValue
                }
                ean {
                  jsonValue
                }
                headline {
                  jsonValue
                }
                variant {
                  jsonValue
                }
                primaryImage: field(name: "primaryImage") {
                  ... on ImageField {
                    src
                  }
                }
                productline {
                  jsonValue
                }

                description: field(name: "description") {
                  jsonValue
                }
                brand: name
                ancestors(
                  includeTemplateIDs: [
                    "9616177DA9B9488CB5A1B76FAC57B3E4"
                    "97CE3CDCBD8D44A9960B3014BC9990CF"
                  ]
                ) {
                  ...nameAndTemplate
                }
              }
            }
          }
        }
      }
    }
  }

  fragment nameAndTemplate on Item {
    name
    template {
      name
    }
  }
`;

export default mikMakProductFeed;
