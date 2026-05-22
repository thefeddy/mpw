import { Injectable } from "@nestjs/common";
import { TmdbService } from "@tmdb/tmdb.service";


@Injectable()
export class SearchService {
    constructor(private readonly tmdbService: TmdbService) { }

    async searchTmdb(type: string, query: string, page: string) {
        const data = await this.tmdbService.get(`search/${type}`, {
            query,
            page,
            language: 'en-US',
            include_adult: 'false',
        });

        return {
            results: data.results,
            pagination: { total: data.total_pages, current: data.page },
        };
    }
}