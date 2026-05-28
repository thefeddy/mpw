/* NestJS Core & Common Utilities */
import {
    Controller,
    Get,
    Param,
    Post,
    HttpStatus,
    HttpException,
    InternalServerErrorException,
    ServiceUnavailableException,
    ParseEnumPipe,
    ParseIntPipe,
    UseGuards
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ApiParam } from '@nestjs/swagger';

/* Third-Party Libraries */
import { firstValueFrom } from 'rxjs';

/* Authentication & Security Guards */
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { GetUser } from '@auth/get-user.decorator';

/* Users & Entities */
import { User } from '@users/entities/user.entity';

/* Domain Constants, Enums & Local Services */
import { TmdbType } from '../common/enums/tmdb-type.enum';
import { LibraryService } from './library.service';
import { SearchService } from '@search/search.service';
import { TmdbService } from '@tmdb/tmdb.service';

/* Utils*/
import { resolveBackgroundImage } from './utils/image-resolver.util';

@Controller('library')
export class LibraryController {
    constructor(private readonly http: HttpService,
        private readonly libraryService: LibraryService,
        private readonly searchService: SearchService,
        private readonly tmdbService: TmdbService
    ) { }

    @Get('user/:userId')
    async getUserList(@Param('userId', ParseIntPipe) userId: number) {
        return this.libraryService.getList({ userId });
    }

    @Get('community/:communityId')
    async getCommunityList(@Param('communityId', ParseIntPipe) communityId: number) {
        return this.libraryService.getList({ communityId });
    }

    @ApiParam({
        name: 'type',
        enum: TmdbType,
        description: 'The type of media (movie or tv)',
    })
    @UseGuards(JwtAuthGuard)
    @Post('user/:userId/:type/:mediaId')
    async addToLibrary(
        @GetUser() user: User,
        @Param('type', new ParseEnumPipe(TmdbType)) type: TmdbType,
        @Param('mediaId', ParseIntPipe) mediaId: number,
    ) {
        return await this.libraryService.addItemToUser(user, mediaId, type);
    }


    @Get('/details/:type/:id')
    async media(@Param('type') type: string, @Param('id') id: number): Promise<any> {
        try {
            let params = {
                append_to_response: 'watch/providers,videos,images,credits,trailers',
                language: 'en-US',
                include_adult: 'false'
            };

            const [tmdbRawData, detail] = await Promise.all([
                this.tmdbService.get(`${type}/${id}`, params),
                this.libraryService.findById(id).catch(err => {
                    throw new InternalServerErrorException(`Database lookup failed: ${err.message}`);
                })
            ]);

            const {
                'watch/providers': watchProviders,
                backdrop_path,
                poster_path,
                ...cleanFetchedData
            } = tmdbRawData;

            return {
                details: {
                    ...cleanFetchedData,
                    background: resolveBackgroundImage(tmdbRawData),
                    watchProviders,
                    detail
                }
            }

        } catch (error: any) {

            if (error instanceof HttpException) {
                throw error;
            }

            if (error.response) {
                const status = error.response.status;
                const message = error.response.data?.status_message || 'Error communicating with TMDB';
                throw new HttpException({ error: message }, status);
            }

            if (error.request) {
                throw new ServiceUnavailableException('Service Unavailable - Unable to reach TMDB');
            }

            throw new InternalServerErrorException({ error: 'Internal Server Error', details: error.message });
        }
    }

    @Get('/trending/')
    async trending(): Promise<any> {
        return await this.searchService.getTmdbTrending();

    }
}
