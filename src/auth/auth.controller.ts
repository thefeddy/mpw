import { Controller, Get, UseGuards, Req, Body, Post, BadRequestException } from '@nestjs/common';
import { GoogleOAuthGuard } from './guards/google-oauth.guard';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Get('login')
    @UseGuards(GoogleOAuthGuard)
    async googleAuth(@Req() req) {
    }

    @Get('google/callback')
    @UseGuards(GoogleOAuthGuard)
    googleAuthRedirect(@Req() req) {
        return {
            message: 'Authentication successful',
            user: req.user,
        };
    }

    @Post('google/verify')
    async verifyGoogle(@Body('token') token: string) {
        if (!token) {
            throw new BadRequestException('Token body parameter is missing');
        }
        return this.authService.verifyGoogleToken(token);
    }
}