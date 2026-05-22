import { Controller, Get, Param, ParseEnumPipe, ParseIntPipe } from '@nestjs/common';
import { TmdbType } from '../common/enums/tmdb-type.enum'; // Adjust path
import { SearchService } from './search.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Search')
@Controller('search')
export class SearchController {
    constructor(private readonly searchService: SearchService) { }

    @Get(':type/:search/:page')
    async search(
        @Param('type', new ParseEnumPipe(TmdbType)) type: TmdbType,
        @Param('search') search: string,
        @Param('page', ParseIntPipe) page: number,
    ) {
        return await this.searchService.searchTmdb(type, search, page.toString());
    }
}