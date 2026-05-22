import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { UsersService } from './users.service';
import { CommunitiesModule } from '@communities/communities.module';
import { LibraryModule } from '@library/library.module';


@Module({
    imports: [
        TypeOrmModule.forFeature([User]),
        forwardRef(() => CommunitiesModule),
        forwardRef(() => LibraryModule)
    ],
    providers: [UsersService],
    controllers: [UsersController],
    exports: [UsersService],
})
export class UsersModule { }