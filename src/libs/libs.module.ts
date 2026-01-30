import { Global, Module } from '@nestjs/common';
import { LibsService } from './libs.service';


@Global()
@Module({
  providers: [LibsService],
  exports: [LibsService],
})
export class LibsModule { }
