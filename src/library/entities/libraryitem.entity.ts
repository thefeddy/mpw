import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    Unique,
    CreateDateColumn,
    ManyToOne
} from 'typeorm';

import { TmdbType } from '../../common/enums/tmdb-type.enum';

import { User } from '@users/entities/user.entity';
import { Community } from '@communities/entities/communities.entity';

@Entity()
@Unique(['user', 'mediaId', 'type']) // Prevents duplicate entries
export class LibraryItem {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    mediaId!: number;

    @Column({
        type: 'enum',
        enum: TmdbType,
    })
    type!: TmdbType

    @ManyToOne(() => User, (user) => user.library, { nullable: true })
    user?: User;

    @ManyToOne(() => Community, (community) => community.library, { nullable: true })
    community?: Community;

    @CreateDateColumn()
    addedAt!: Date

}