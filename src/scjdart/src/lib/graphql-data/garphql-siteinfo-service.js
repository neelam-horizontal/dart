'use strict';
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator['throw'](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, '__esModule', { value: true });
exports.GraphQLSiteInfoService = void 0;
const graphql_1 = require('@sitecore-jss/sitecore-jss/dist/cjs/graphql');
const debug_1 = __importDefault(require('@sitecore-jss/sitecore-jss/dist/cjs/debug'));
const cache_client_1 = require('@sitecore-jss/sitecore-jss/dist/cjs/cache-client');
const headlessSiteGroupingTemplate = 'E46F3AF2-39FA-4866-A157-7017C4B2A40C';
const sitecoreContentRootItem = '0DE95AE4-41AB-4D01-9EB0-67441B7C2450';
const defaultQuery = /* GraphQL */ `
  query ($pageSize: Int = 10, $after: String) {
    search(
      where: {
        AND: [
          { name: "_templates", value: "${headlessSiteGroupingTemplate}", operator: CONTAINS }
          { name: "_path", value: "${sitecoreContentRootItem}", operator: CONTAINS }
        ]
      }
      first: $pageSize
      after: $after
    ) {
      pageInfo {
        endCursor
        hasNext
      }
      results {
        ... on Item {
          name: field(name: "SiteName") {
            value
          }
          hostName: field(name: "Hostname") {
            value
          }
          language: field(name: "Language_f19277fe1b854b0a8c265e74d766b3a3") {
            value
          }
          languageDefault: field(name: "language") {
            value
          }
        }
      }
    }
  }
`;
class GraphQLSiteInfoService {
  /**
   * Creates an instance of graphQL service to retrieve site configuration list from Sitecore
   * @param {GraphQLSiteInfoServiceConfig} config instance
   */
  constructor(config) {
    this.config = config;
    this.graphQLClient = this.getGraphQLClient();
    this.cache = this.getCacheClient();
  }
  get query() {
    return defaultQuery;
  }
  fetchSiteInfo() {
    var _a, _b;
    return __awaiter(this, void 0, void 0, function* () {
      const cachedResult = this.cache.getCacheValue(this.getCacheKey());
      if (cachedResult) {
        return cachedResult;
      }
      if (process.env.SITECORE) {
        debug_1.default.multisite('Skipping site information fetch (building on XM Cloud)');
        return [];
      }
      const results = [];
      let hasNext = true;
      let after = '';
      while (hasNext) {
        const response = yield this.graphQLClient.request(this.query, {
          pageSize: this.config.pageSize,
          after,
        });
        const result =
          (_b =
            (_a = response === null || response === void 0 ? void 0 : response.search) === null ||
            _a === void 0
              ? void 0
              : _a.results) === null || _b === void 0
            ? void 0
            : _b.reduce((result, current) => {
                result.push({
                  name: current.name.value,
                  hostName: current.hostName.value,
                  language: current.language?.value
                    ? current.language.value
                    : current.languageDefault.value,
                });
                return result;
              }, []);
        results.push(...result);
        hasNext = response.search.pageInfo.hasNext;
        after = response.search.pageInfo.endCursor;
      }
      this.cache.setCacheValue(this.getCacheKey(), results);
      return results;
    });
  }
  /**
   * Gets cache client implementation
   * Override this method if custom cache needs to be used
   * @returns CacheClient instance
   */
  getCacheClient() {
    var _a, _b;
    return new cache_client_1.MemoryCacheClient({
      cacheEnabled: (_a = this.config.cacheEnabled) !== null && _a !== void 0 ? _a : true,
      cacheTimeout: (_b = this.config.cacheTimeout) !== null && _b !== void 0 ? _b : 10,
    });
  }
  /**
   * Gets a GraphQL client that can make requests to the API. Uses graphql-request as the default
   * library for fetching graphql data (@see GraphQLRequestClient). Override this method if you
   * want to use something else.
   * @returns {GraphQLClient} implementation
   */
  getGraphQLClient() {
    if (!this.config.endpoint) {
      if (!this.config.clientFactory) {
        throw new Error('You should provide either an endpoint and apiKey, or a clientFactory.');
      }
      return this.config.clientFactory({
        debugger: debug_1.default.multisite,
      });
    }
    return new graphql_1.GraphQLRequestClient(this.config.endpoint, {
      apiKey: this.config.apiKey,
      debugger: debug_1.default.multisite,
    });
  }
  getCacheKey() {
    return 'siteinfo-service-cache';
  }
}
exports.GraphQLSiteInfoService = GraphQLSiteInfoService;
