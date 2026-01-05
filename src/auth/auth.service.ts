import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findByEmail(email);
        if (user && (await bcrypt.compare(pass, user.password))) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    async login(user: any) {
        const payload = { username: user.email, sub: user.id, role: user.role };
        const accessToken = this.jwtService.sign(payload);
        const refreshToken = this.jwtService.sign(payload, {
            secret: process.env.JWT_REFRESH_SECRET,
            expiresIn: process.env.JWT_REFRESH_EXPIRATION_TIME as any,
        });

        await this.usersService.setCurrentRefreshToken(refreshToken, user.id);

        return {
            access_token: accessToken,
            refresh_token: refreshToken,
            user,
        };
    }

    async logout(userId: string) {
        return this.usersService.removeRefreshToken(userId);
    }

    async refreshTokens(userId: string, refreshToken: string) {
        const user = await this.usersService.getUserIfRefreshTokenMatches(
            refreshToken,
            userId,
        );
        if (!user) throw new UnauthorizedException('Access Denied');

        const payload = { username: user.email, sub: user.id, role: user.role };
        const accessToken = this.jwtService.sign(payload);
        const newRefreshToken = this.jwtService.sign(payload, {
            secret: process.env.JWT_REFRESH_SECRET,
            expiresIn: process.env.JWT_REFRESH_EXPIRATION_TIME as any,
        });

        await this.usersService.setCurrentRefreshToken(newRefreshToken, user.id);

        return {
            access_token: accessToken,
            refresh_token: newRefreshToken,
            user,
        };
    }
}
