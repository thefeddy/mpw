import { Module } from '@nestjs/common';
import { LibraryService } from './library.service';
import { LibraryController } from './library.controller';
import { LibraryItem } from './entities/libraryitem.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([LibraryItem]),
  ],
  providers: [LibraryService],
  controllers: [LibraryController]
})
export class LibraryModule { }

