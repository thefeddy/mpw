import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@users/entities/user.entity';

import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';
import { Community } from './entities/communities.entity';
import { LibraryItem } from '@library/entities/libraryitem.entity';
import { UsersModule } from '@users/users.module';
import { LibraryModule } from '@library/library.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Community]),
        forwardRef(() => UsersModule),
        forwardRef(() => LibraryModule)
    ],
    providers: [CommunitiesService],
    controllers: [CommunitiesController],
    exports: [CommunitiesService],
})
export class CommunitiesModule { }