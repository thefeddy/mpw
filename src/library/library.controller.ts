import { Controller, Get, Param, ParseEnumPipe, ParseIntPipe, Post, UseGuards } from '@nestjs/common';

import { LibraryService } from './library.service';
import { TmdbType } from '../common/enums/tmdb-type.enum';
import { ApiParam } from '@nestjs/swagger';
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { GetUser } from '@auth/get-user.decorator';
import { User } from '@users/entities/user.entity';

@Controller('library')
export class LibraryController {
    constructor(private readonly libraryService: LibraryService) { }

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
}
