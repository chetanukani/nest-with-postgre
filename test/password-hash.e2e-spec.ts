import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from './../src/app.module';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './../src/users/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UsersService } from './../src/users/users.service';
import { CreateUserDto } from './../src/users/dto/create-user.dto';

describe('Password Hashing (e2e)', () => {
    let app: INestApplication;
    let userRepository: Repository<User>;
    let usersService: UsersService;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();

        userRepository = moduleFixture.get<Repository<User>>(getRepositoryToken(User));
        usersService = moduleFixture.get<UsersService>(UsersService);
    });

    afterAll(async () => {
        await app.close();
    });

    it('should hash password on creation', async () => {
        const createUserDto: CreateUserDto = {
            email: 'test@example.com',
            password: 'plainPassword123',
            firstName: 'Test',
            lastName: 'User',
        };

        // Clean up if exists
        await userRepository.delete({ email: createUserDto.email });

        const user = await usersService.create(createUserDto);

        const savedUser = await userRepository.findOne({
            where: { id: user.id },
            select: ['password']
        });

        if (!savedUser) throw new Error('User not found');
        if (!savedUser.password) throw new Error('Password not selected');

        expect(savedUser.password).not.toBe(createUserDto.password);
        expect(savedUser.password).toMatch(/^\$2b\$/); // Bcrypt prefix
        const isMatch = await bcrypt.compare(createUserDto.password, savedUser.password);
        expect(isMatch).toBe(true);
    });

    it('should hash password on update', async () => {
        const email = 'update-test@example.com';
        const initialPassword = 'initialPassword';
        const newPassword = 'newPassword';

        // Clean up
        await userRepository.delete({ email });

        const user = await usersService.create({
            email,
            password: initialPassword,
            firstName: 'Update',
            lastName: 'Test',
        });

        // Update password
        await usersService.update(user.id, { password: newPassword });

        const updatedUser = await userRepository.findOne({
            where: { id: user.id },
            select: ['password']
        });

        if (!updatedUser) throw new Error('User not found');
        if (!updatedUser.password) throw new Error('Password not selected');

        expect(updatedUser.password).not.toBe(newPassword);
        expect(updatedUser.password).not.toBe(user.password); // Should be different hash
        const isMatch = await bcrypt.compare(newPassword, updatedUser.password);
        expect(isMatch).toBe(true);
    });
});
