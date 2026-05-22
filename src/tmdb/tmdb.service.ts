import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class TmdbService {
    private readonly baseUrl = process.env.TMDB_BASE_URL;
    private readonly apiKey = process.env.TMDB_API_KEY;

    constructor(private readonly http: HttpService) { }

    // Centralized request method
    async get(path: string, params: Record<string, any> = {}) {
        const url = `${this.baseUrl}${path}`;
        const { data } = await firstValueFrom(
            this.http.get(url, {
                params: {
                    api_key: this.apiKey,
                    ...params, // Spread dynamic params (query, page, etc.)
                },
            }),
        );
        return data;
    }
}