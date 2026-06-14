import { Client } from '@elastic/elasticsearch';
import { ELASTIC_CONFIG } from '../config/env';
import { ELASTICSEARCH_CLIENT } from './elasticsearch.token';

export const elasticsearchProviders = [
  {
    provide: ELASTICSEARCH_CLIENT,

    useFactory: () => {
      if (!ELASTIC_CONFIG.node) {
        throw new Error(
          'ELASTIC_NODE is required',
        );
      }

      return new Client({
        node: ELASTIC_CONFIG.node,

        auth:
          ELASTIC_CONFIG.username &&
            ELASTIC_CONFIG.password
            ? {
              username:
                ELASTIC_CONFIG.username,

              password:
                ELASTIC_CONFIG.password,
            }
            : undefined,
      });
    },
  },
];
