import { Body, Controller, Get, Patch, UseGuards, Request } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateUserDTO } from './dto/update-user';
import { JwtAuthGuard } from '@auth/guards/jwt-auth.guard';
import { UserRO } from './ro/user.ro';

@ApiTags('Users')
@ApiBearerAuth() // Tells Swagger to expect a JWT
@Controller('users') // Namespace your routes properly
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @UseGuards(JwtAuthGuard)
    @Get('profile')
    @ApiOperation({ summary: 'Get current user profile' })
    async getProfile(@Request() req): Promise<UserRO> {
        return await this.usersService.getProfile(req.user.id);
    }

    @UseGuards(JwtAuthGuard)
    @Patch('update')
    @ApiOperation({ summary: 'Update authenticated user' })
    async update(
        @Body() updateDto: UpdateUserDTO,
        @Request() req,
    ): Promise<UserRO> {
        return await this.usersService.update(req.user.id, updateDto);
    }

    @UseGuards(JwtAuthGuard)
    @Patch('deactivate')
    @ApiOperation({ summary: 'Deactivate authenticated user' })
    async deactivate(@Request() req): Promise<{ success: boolean }> {
        await this.usersService.deactivate(req.user.id);
        return { success: true };
    }

    @UseGuards(JwtAuthGuard)
    @ApiOperation({ summary: `Get User's Profile` })
    @Get('/profile/')
    async profile(
        @Request() req: any
    ): Promise<any> {
        return await this.usersService.getProfile(req?.user.id);
    }
}