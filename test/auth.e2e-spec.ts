import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { CreateUserDto } from './../src/users/dto/create-user.dto';

describe('AuthController (e2e)', () => {
    let app: INestApplication;
    let accessToken: string;
    let refreshToken: string;

    const testUser: CreateUserDto = {
        email: 'testauth@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'Auth',
    };

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    it('/auth/register (POST)', () => {
        return request(app.getHttpServer())
            .post('/auth/register')
            .send(testUser)
            .expect(201)
            .expect((res) => {
                expect(res.body.email).toEqual(testUser.email);
                expect(res.body.password).toBeUndefined();
            });
    });

    it('/auth/login (POST)', () => {
        return request(app.getHttpServer())
            .post('/auth/login')
            .send({ email: testUser.email, password: testUser.password })
            .expect(201)
            .expect((res) => {
                expect(res.body.access_token).toBeDefined();
                expect(res.body.refresh_token).toBeDefined();
                expect(res.body.user.email).toEqual(testUser.email);
                accessToken = res.body.access_token;
                refreshToken = res.body.refresh_token;
            });
    });

    it('/auth/profile (GET) - with token', () => {
        return request(app.getHttpServer())
            .get('/auth/profile')
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(200)
            .expect((res) => {
                expect(res.body.username).toEqual(testUser.email);
            });
    });

    it('/auth/profile (GET) - without token', () => {
        return request(app.getHttpServer())
            .get('/auth/profile')
            .expect(401);
    });

    it('/auth/refresh (POST)', () => {
        return request(app.getHttpServer())
            .post('/auth/refresh')
            .set('Authorization', `Bearer ${refreshToken}`)
            .expect(201)
            .expect((res) => {
                expect(res.body.access_token).toBeDefined();
                expect(res.body.refresh_token).toBeDefined();
                accessToken = res.body.access_token; // Update for logout
            });
    });

    it('/auth/logout (POST)', () => {
        return request(app.getHttpServer())
            .post('/auth/logout')
            .set('Authorization', `Bearer ${accessToken}`)
            .expect(201);
    });
});
