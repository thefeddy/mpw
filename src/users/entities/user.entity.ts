import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    Unique,
    CreateDateColumn,
    ManyToMany,
} from 'typeorm';

import { Community } from '@communities/entities/communities.entity';
import { LibraryItem } from '@library/entities/libraryitem.entity';

@Entity('users')
@Unique('UQ_USER_EMAIL', ['email'])
@Unique('UQ_USER_DISPLAY_NAME', ['display_name'])

export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    email!: string;

    @CreateDateColumn()
    joined!: Date;

    @Column({ nullable: true })
    display_name!: string;

    @Column({ default: false, select: false })
    deactivated!: boolean;

    @Column({ default: false, select: false })
    staff!: boolean;

    @Column({ default: false, select: false })
    superuser!: boolean;

    @Column({ nullable: true, select: false })
    discord_id!: string;

    @Column({ nullable: true, select: false })
    photo!: string;

    @ManyToMany(() => Community, (community) => community.members)
    communities!: Community[];

    @ManyToMany(() => LibraryItem, (library) => library.id)
    library?: LibraryItem[];
}