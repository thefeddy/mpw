import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from '@auth/auth.module';
import { UsersModule } from '@users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TmdbModule } from '@tmdb/tmdb.module';
import { SearchModule } from '@search/search.module';

import { CommunitiesModule } from '@communities/communities.module';
import { LibraryModule } from './library/library.module';


@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '.env',
        }),
        TypeOrmModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.get<string>('DB_HOST') || 'localhost',
                port: configService.get<number>('DB_PORT') || 5432,
                username: configService.get<string>('DB_USERNAME'),
                password: configService.get<string>('DB_PASSWORD'),
                database: configService.get<string>('DB_DATABASE'),
                autoLoadEntities: true,
                synchronize: true,
            }),
        }),
        AuthModule,
        UsersModule,
        TmdbModule,
        SearchModule,
        CommunitiesModule,
        LibraryModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule { }