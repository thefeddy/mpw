import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateUserDTO } from './dto/update-user';
import { UserRO } from './ro/user.ro';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async findByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findOne({ where: { email } });
    }

    async getProfile(id: number): Promise<UserRO> {
        const user = await this.userRepository.findOne({
            where: { id },
            relations: ['communities']
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return {
            id: user.id,
            email: user.email,
            display_name: user.display_name,
            discord_id: user.discord_id,
            joined: user.joined,
            communities: user.communities
        };
    }

    async findById(id: number): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    async findOrCreate(profile: any): Promise<User> {
        let user = await this.findByEmail(profile.emails[0].value);

        if (!user) {
            user = this.userRepository.create({
                email: profile.emails[0].value,
                display_name: profile.displayName,
                photo: profile.photos?.[0]?.value || profile._json?.picture
            });
            await this.userRepository.save(user);
        }
        return user;
    }

    async update(id: number, updateDto: UpdateUserDTO): Promise<UserRO> {
        const user = await this.findById(id);
        Object.assign(user, updateDto);

        try {
            return await this.userRepository.save(user);
        } catch (error: any) {
            if (error.code === '23505') {
                throw new ConflictException('Display name or discord ID already taken');
            }
            throw error;
        }
    }

    async deactivate(id: number): Promise<void> {
        const user = await this.findById(id);
        user.deactivated = true;
        await this.userRepository.save(user);
    }
}