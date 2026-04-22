import { DocumentNode } from 'graphql';

export interface GraphQLClient {
  /**
   * Execute graphql request
   * @param {string | DocumentNode} query graphql query
   * @param {Object} variables graphql variables
   */
  request<T>(query: string | DocumentNode, variables?: { [key: string]: unknown }): Promise<T>;
}

/**
 * Data needed to paginate results
 */
export interface PageInfo {
  /**
   * string token that can be used to fetch the next page of results
   */
  endCursor: string;
  /**
   * a value that indicates whether more pages of results are available
   */
  hasNext: boolean;
}

/**
 * Schema of data returned in response to a "sitemap" query request
 * @template T The type of objects being requested.
 */
export type SitemapQueryResult<T> = {
  search: {
    total: string;
    /**
     * Data needed to paginate the sitemap results
     */
    pageInfo: PageInfo;
    /*
     * the type of data querying about items matching the sitemap criteria
     */
    results: T[];
  };
};

/**
 * Describes the variables used by the 'sitemap' query. Language should always be specified.
 * The other predicates are optional.
 */
export interface SitemapQueryVariables {
  /**
   * Optional. The ID of the sitemap root item. Fetch items that have this item as an ancestor.
   */
  rootID?: string;

  /**
   * Optional. Sitecore template ID(s). Fetch items that inherit from this template(s).
   */
  templateID?: string;

  /** common variable for all GraphQL queries
   * it will be used for every type of query to regulate result batch size
   * Optional. How many result items to fetch in each GraphQL call. This is needed for pagination.
   * @default 10
   */
  pageSize?: number;
}

/**
 * Configuration options for service classes that extend @see SitemapQueryService.
 * This extends @see sitemapQueryVariables because properties that can be passed to the sitemap query
 * as predicates should be configurable. 'language' is excluded because, normally, all properties
 * except 'language' are consistent across languages so they are passed to constructors, and
 * 'language' can vary so it is passed to methods.
 *
/**
 * Provides functionality for performing GraphQL 'sitemap' operations, including handling pagination.
 * This class is meant to be extended or used as a mixin; it's not meant to be used directly.
 * @template T The type of objects being requested.
 * @mixin
 */
export class SitemapQueryService<T> {
  /**
   * Creates an instance of sitemap query service.
   * @param {GraphQLClient} client that fetches data from a GraphQL endpoint.
   */
  constructor(protected client: GraphQLClient) {}

  /**
   * 1. Validates mandatory sitemap query arguments
   * 2. Executes sitemap query with pagination
   * 3. Aggregates pagination results into a single result-set.
   * @template T The type of objects being requested.
   * @param {string | DocumentNode} query the sitemap query.
   * @param {sitemapQueryVariables} args sitemap query arguments.
   * @returns {T[]} array of result objects.
   * @throws {RangeError} if a valid root item ID is not provided.
   * @throws {RangeError} if the provided language(s) is(are) not valid.
   */
  async fetch(query: string | DocumentNode, args: SitemapQueryVariables): Promise<T[]> {
    if (!args.rootID) {
      throw new RangeError('"rootID" must be non-empty strings');
    }

    let results: T[] = [];
    let hasNext = true;
    let resultLength = 0;
    let after = '';
    let total = '';

    while (hasNext) {
      const fetchResponse = await this.client.request<SitemapQueryResult<T>>(query, {
        ...args,
        after,
      });

      results = results.concat(fetchResponse.search.results);
      resultLength = fetchResponse.search.results.length;
      hasNext = fetchResponse.search.pageInfo.hasNext;
      after = fetchResponse.search.pageInfo.endCursor;
      total = fetchResponse.search.total;
      console.log('Length', resultLength);
    }
    console.log('Total Result', total);
    return results;
  }
}
