import { Global, Module } from '@nestjs/common';
import { elasticsearchProviders } from './elasticsearch.provider';


@Global()
@Module({
  providers: [...elasticsearchProviders],

  exports: [...elasticsearchProviders],
})
export class ElasticsearchModule { }
