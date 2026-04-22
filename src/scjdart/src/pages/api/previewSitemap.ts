import type { NextApiRequest, NextApiResponse } from 'next';
import { GraphQLClient } from 'graphql-request';
import { getGqlClient } from 'lib/utils/graphql-utils';
import { getPublicUrl } from 'lib/utils/public-url-utils';
import { siteResolver } from 'lib/site-resolver';
import { SitemapQueryService } from 'lib/sitemap-service';
import { RawStartItemGqlData } from './mikmakproductfeed';
import { uniqBy } from 'lodash';
import config from 'temp/config';
import { SiteDomainLocale } from 'lib/graphql-data/domains-query';

export type RawGqlData = {
  language: {
    name: string;
  };
  url: {
    path: string;
  };
  id: string;
  name: string;
  ChangeFrequency: {
    jsonValue: {
      fields: {
        Value: {
          value: string;
        };
      };
    };
  };
  Priority: {
    jsonValue: {
      fields: {
        Value: {
          value: string;
        };
      };
    };
  };
  Updated: {
    value: string;
  };
};
const previewSitemapApi = async (
  req: NextApiRequest,
  res: NextApiResponse
): Promise<NextApiResponse | void> => {
  const siteDomains = config?.siteDomains ? JSON.parse(config?.siteDomains) : [];
  const locales: string[] = [
    ...new Set([...siteDomains.map((x: SiteDomainLocale) => x.locales ?? []).flat()]),
  ];
  const graphQLClient = getGqlClient();
  const hostName = req.headers['host']?.split(':')[0] || 'localhost';
  const site = siteResolver.getByHost(hostName);
  const lang = (req.query['lang'] as string) || site?.language;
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
  const startItemLookup = await graphQLClient.request<RawStartItemGqlData>(startItemQuery, {
    language: lang,
    site: site?.name,
  });
  const startItem = startItemLookup.layout?.item?.id;

  const query = `
    query ($rootID: String, $templateID: String, $after: String) {
      search(
        where: {
          AND: [
            { name: "_path", value: $rootID, operator: CONTAINS }
            { name: "_templates", value: $templateID, operator: CONTAINS }
          ]
        }
        first: 300
        after: $after
      ) {
        total
        pageInfo {
          endCursor
          hasNext
        }
        results {
          language{
            name
          }
          url {
            path
          }
          id
          name
          ChangeFrequency: field(name: "ChangeFrequency") {
            jsonValue
          }
          Priority: field(name: "Priority") {
            jsonValue
          }
          Updated: field(name: "__Updated") {
            value
          }
        }
        }
      }
  `;

  const queryVariables = {
    rootID: startItem,
    templateID: 'CE8785E6-0B62-45E8-AE0D-C360BD110D5F',
  };
  const sitemapService = new SitemapQueryService<RawGqlData>(graphQLClient as GraphQLClient);

  const resultsOriginal = await sitemapService.fetch(query, queryVariables);
  const results = uniqBy(resultsOriginal, (x) => x.url.path);

  const publicUrl = process.env.PUBLIC_URL || getPublicUrl();

  const previewSitemapData = results
    .map((e) => {
      if (
        e.ChangeFrequency.jsonValue.fields.Value.value.toLowerCase() !== 'donotinclude' &&
        locales.includes(e.language.name)
      ) {
        const formattedDate =
          e.Updated.value.substring(0, 4) +
          '-' +
          e.Updated.value.substring(4, 6) +
          '-' +
          e.Updated.value.substring(6, 8);
        return `<url>
        <loc>${publicUrl}${e.url.path}</loc>
        <lastmod>${formattedDate}</lastmod>
        <changefreq>${e.ChangeFrequency.jsonValue.fields.Value.value}</changefreq>
        <priority>${e.Priority.jsonValue.fields.Value.value}</priority>
      </url>`;
      } else return;
    })
    .join('');

  res.setHeader('Content-Type', 'text/xml;charset=utf-8');

  return res.send(`
  <urlset xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
   ${previewSitemapData}
  </urlset>
  `);
};

export default previewSitemapApi;
