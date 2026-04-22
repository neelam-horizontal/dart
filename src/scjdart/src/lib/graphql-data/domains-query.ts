import { gql } from 'graphql-request';
import { getGqlClient } from 'lib/utils/graphql-utils';
import { DomainLocale } from 'next/dist/server/config';

export type RawDomainGqlData = {
  search: {
    results: {
      siteName: { value: string };
      hostName: { value: string };
      language: { value: string };
      languageDefault: { value: string };
      children: {
        results: {
          domain: { value: string };
          previewDomain?: { value: string };
          defaultLocale: { targetItem: { name: string } };
          otherLocales: { targetItems: { name: string }[] };
          otherPreviewLocales: { targetItems: { name: string }[] };
        }[];
      };
      parent: {
        parent: {
          name: { value: string };
          nameDefault: { value: string };
        };
      };
    }[];
  };
};

export type SiteDomainLocale = DomainLocale & {
  siteName: string;
  previewDomain: string;
};

const domainsQuery = async (appName: string): Promise<SiteDomainLocale[]> => {
  // Ensure response is text/html
  const graphQLClient = getGqlClient();

  const query = gql`
    query DomainQuery($dartTenantId: String!, $siteGroupingTemplateId: String!) {
      search(
        where: {
          AND: [
            { name: "_language", value: "en", operator: EQ }
            { name: "_path", value: $dartTenantId, operator: CONTAINS }
            { name: "_templates", value: $siteGroupingTemplateId, operator: EQ }
          ]
        }
      ) {
        results {
          siteName: field(name: "SiteName") {
            value
          }
          hostName: field(name: "HostName") {
            value
          }
          language: field(name: "Language_f19277fe1b854b0a8c265e74d766b3a3") {
            value
          }
          languageDefault: field(name: "Language") {
            value
          }
          children {
            results {
              ... on SiteDomain {
                domain {
                  value
                }
                # prevent from breaking if field is missing
                previewDomain: field(name: "previewDomain") {
                  value
                }
                defaultLocale {
                  targetItem {
                    name
                  }
                }
                otherLocales {
                  targetItems {
                    name
                  }
                }
                otherPreviewLocales {
                  targetItems {
                    name
                  }
                }
              }
            }
          }
          parent {
            parent {
              ... on Item {
                name: field(name: "Name_3e4f559f8e594405b50d619811371f6c") {
                  value
                }
                nameDefault: field(name: "name") {
                  value
                }
              }
            }
          }
        }
      }
    }
  `;

  const queryVariables = {
    dartTenantId: '{75A3FC70-5A66-4DC1-87B5-CAD2F53323F4}',
    siteGroupingTemplateId: '{E46F3AF2-39FA-4866-A157-7017C4B2A40C}',
  };

  const data = await graphQLClient.request<RawDomainGqlData>(query, queryVariables);
  const isPreview = !!process.env.IS_PREVIEW_SITE;
  const lookup: Record<string, SiteDomainLocale> = {};
  data.search?.results?.map((e) => {
    const parentName = e.parent?.parent?.name?.value
      ? e.parent?.parent?.name?.value
      : e.parent?.parent?.nameDefault?.value;
    if (process.env.DOCKER_PUBLIC_URL || parentName === appName) {
      // Get default site settings values from Site Grouping entry.
      const lang = e.language?.value ? e.language?.value : e.languageDefault?.value;
      e.hostName.value
        .split('|')
        .map((x) => x.trim())
        .forEach((x) => {
          const siteData: SiteDomainLocale = {
            siteName: e.siteName.value,
            defaultLocale: lang,
            domain: x,
            previewDomain: x,
            locales: [lang],
          };

          // strip out the port if present
          const domain = siteData.domain.split(':')[0];

          lookup[domain] = siteData;
        });

      // Get custom domain mapping items.
      e.children.results?.forEach((x) => {
        let locales = [];
        if (isPreview) {
          locales = x.otherPreviewLocales?.targetItems?.map((d) => d.name);
        } else {
          locales = x.otherLocales?.targetItems?.map((d) => d.name);
        }
        const siteData: SiteDomainLocale = {
          siteName: e.siteName.value,
          defaultLocale: x.defaultLocale.targetItem?.name,
          domain: x.domain.value,
          previewDomain: x.previewDomain?.value || x.domain.value,
          locales: [x.defaultLocale.targetItem?.name, ...locales],
        };

        // strip out the port if present
        const domain = siteData.domain.split(':')[0];

        lookup[domain] = siteData;
      });
    }
  });

  return Object.values(lookup);
};

export default domainsQuery;
