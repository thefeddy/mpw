import { Module } from '@nestjs/common';
import { LibraryService } from './library.service';
import { LibraryController } from './library.controller';
import { LibraryItem } from './entities/libraryitem.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { SearchService } from '@search/search.service';
import { TmdbModule } from '@tmdb/tmdb.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([LibraryItem]),
    HttpModule,
    TmdbModule
  ],
  providers: [LibraryService, SearchService],
  controllers: [LibraryController]
})
export class LibraryModule { }

