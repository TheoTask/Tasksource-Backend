// src/app.module.ts

import { Module } from '@nestjs/common';
import { BlogsController } from './blogs/blogs.controller';
import { CareersController } from './careers/careers.controller';

@Module({
  imports: [],
  controllers: [BlogsController,CareersController],
  providers: [],
})
export class AppModule {}