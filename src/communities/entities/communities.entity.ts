import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    OneToOne,
    JoinColumn,
    Unique,
    Index,
    BeforeInsert,
    OneToMany,
    ManyToMany,
    JoinTable,
    ManyToOne,
    CreateDateColumn,
} from 'typeorm';


import { randomBytes } from 'crypto';

//import { CommunityRO } from './community.ro';

import { User } from '@users/entities/user.entity';
import { LibraryItem } from '@library/entities/libraryitem.entity';

@Entity()
export class Community {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @ManyToOne(() => User, (user) => user.id)
    owner!: User;

    @Column({ nullable: true, select: false })
    join_password!: string;

    @Column()
    open?: boolean;

    @Column({ default: false })
    private?: boolean;

    @Column({ nullable: true, select: false })
    discord_webhook?: string;

    @Column({ nullable: true })
    discord?: string;

    @Column({ nullable: true })
    photo?: string;

    @Column({ nullable: true })
    banner?: string;

    @CreateDateColumn()
    created!: Date;

    @ManyToMany(() => User, (user) => user.communities)
    @JoinTable({ name: 'community_members' }) // Avoid naming conflict
    members!: User[];

    @ManyToMany(() => LibraryItem, (library) => library.id)
    library?: LibraryItem[];
}
