import { Test, TestingModule } from '@nestjs/testing';
import { SearchController } from './search.controller';
import { SearchService } from './search.service';
import { TmdbType } from '../common/enums/tmdb-type.enum';

describe('SearchController', () => {
    let controller: SearchController;
    let service: SearchService;

    // Create a mock service
    const mockSearchService = {
        searchTmdb: jest.fn().mockResolvedValue({
            results: [],
            search: 'matrix',
            pagination: { total: 1, current: 1 }
        }),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [SearchController],
            providers: [
                {
                    provide: SearchService,
                    useValue: mockSearchService,
                },
            ],
        }).compile();

        controller = module.get<SearchController>(SearchController);
        service = module.get<SearchService>(SearchService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    it('should call searchService.searchTmdb with correct parameters', async () => {
        const type = TmdbType.MOVIE;
        const query = 'matrix';
        const page = '1';

        const result = await controller.search(type, query, page);

        expect(service.searchTmdb).toHaveBeenCalledWith(type, query, page);

        expect(result.search).toEqual('matrix');
    });
});