import { GraphQLClient } from 'graphql-request';

export const getGqlClient = () => {
  const graphQLClient = new GraphQLClient(
    process.env.GRAPH_QL_ENDPOINT || '/sitecore/api/graph/edge'
  );
  graphQLClient.setHeader(
    'sc_apikey',
    process.env.SITECORE_API_KEY || '39D75A0F-41DA-4034-9C6A-5031B44BBB69'
  );
  return graphQLClient;
};
