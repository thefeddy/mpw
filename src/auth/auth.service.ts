// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service'; // <--- Import your users service
import * as jwt from 'jsonwebtoken';
import jwksClient from 'jwks-rsa';

@Injectable()
export class AuthService {
    private jwksClient;

    // Inject your UsersService here
    constructor(
        private readonly jwtService: JwtService,
        private readonly usersService: UsersService,
    ) {
        this.jwksClient = jwksClient({
            jwksUri: 'https://www.googleapis.com/oauth2/v3/certs',
            cache: true,
            rateLimit: true,
        });
    }

    async verifyGoogleToken(token: string) {
        return new Promise((resolve, reject) => {
            const decodedToken: any = jwt.decode(token, { complete: true });
            if (!decodedToken || !decodedToken.header) {
                return reject(new UnauthorizedException('Invalid JWT structural layout'));
            }

            const kid = decodedToken.header.kid;

            this.jwksClient.getSigningKey(kid, (err, key: any) => {
                if (err || !key) {
                    return reject(new UnauthorizedException('Unable to retrieve Google keys'));
                }

                const signingKey = key.getPublicKey();

                jwt.verify(
                    token,
                    signingKey,
                    {
                        algorithms: ['RS256'],
                        audience: process.env.GOOGLE_CLIENT_ID,
                        issuer: ['https://accounts.google.com', 'accounts.google.com'],
                    },
                    async (verifyErr, payload: any) => {
                        if (verifyErr || !payload) {
                            return reject(new UnauthorizedException('Google validation failed'));
                        }
                        const normalizedProfile = {
                            emails: [{ value: payload.email }],
                            displayName: payload.name || `${payload.given_name} ${payload.family_name}`,
                            photos: [{ value: payload.picture }],
                        };
                        const user = await this.usersService.findOrCreate(normalizedProfile);
                        const appToken = this.jwtService.sign({
                            userId: user.id,
                            email: user.email,
                        });

                        resolve({
                            access_token: appToken,
                            user: {
                                id: user.id,
                                email: user.email,
                                display_name: user.display_name,
                                photo: user.photo,
                            }
                        });
                    }
                );
            });
        });
    }
}

