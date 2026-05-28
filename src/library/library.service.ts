import { Injectable } from "@nestjs/common";
import { LibraryItem } from '@library/entities/libraryitem.entity';
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from '@users/entities/user.entity';
import { TmdbType } from "../common/enums/tmdb-type.enum";

@Injectable()
export class LibraryService {
    constructor(
        @InjectRepository(LibraryItem)
        private readonly libraryRepo: Repository<LibraryItem>,
    ) { }

    async findById(mediaId: number): Promise<any> {
        return this.libraryRepo.findOne({
            where: { mediaId },
        });
    }

    async getList(query: { userId?: number; communityId?: number }) {
        const where: any = {};

        if (query.userId) {
            where.user = { id: query.userId };
        }

        if (query.communityId) {
            where.community = { id: query.communityId };
        }

        return await this.libraryRepo.find({
            where,
            order: {
                addedAt: 'DESC' as const
            },
        });
    }

    async addItemToUser(user: User, mediaId: number, type: TmdbType) {
        const newItem = this.libraryRepo.create({
            mediaId,
            type,
            user
        });
        return await this.libraryRepo.save(newItem);
    }
}