const request = require('supertest');
const app = require('../src/app');
const User = require('../src/models/User');
const { connectDB, disconnectDB } = require('./db');
const { setupDatabase } = require('./fixtures/db');

beforeAll(async () => {
    await connectDB();
});

beforeEach(async () => {
    await setupDatabase();
});

afterAll(async () => {
    await disconnectDB();
});

describe('User Authentication', () => {
    describe('POST /auth/signup', () => {
        test('Should signup a new user', async () => {
            const response = await request(app)
                .post('/auth/signup')
                .send({
                    name: 'John Doe',
                    email: 'john@example.com',
                    password: 'test1234',
                    role: 'user'
                })
                .expect(201);

            // Assert response structure
            expect(response.body).toHaveProperty('success', true);
            expect(response.body).toHaveProperty('message', 'User registered successfully');

        });

        test('Should not signup user with invalid email', async () => {
            await request(app)
                .post('/auth/signup')
                .send({
                    name: 'John Doe',
                    email: 'invalid-email',
                    password: 'test1234',
                    role: 'user'
                })
                .expect(400);
        });

    });

    describe('POST /auth/login', () => {

        test('Should not login with wrong password', async () => {
            await request(app)
                .post('/auth/login')
                .send({
                    email: 'test@example.com',
                    password: 'wrongpassword'
                })
                .expect(401);
        });

        test('Should not login nonexistent user', async () => {
            await request(app)
                .post('/auth/login')
                .send({
                    email: 'nonexistent@example.com',
                    password: 'test1234'
                })
                .expect(404);
        });
    });
});