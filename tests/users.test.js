import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import app from '../server.js';
import User from '../models/Users.js';

let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

afterEach(async () => {
    await User.deleteMany({});
});

describe('User API', () => {
    const validUser = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        dateOfBirth: '1990-01-01',
        monthlyIncome: 5000,
        creditScore: 720
    };

    describe('POST /api/users', () => {
        it('should create a user with valid data', async () => {
            const response = await request(app)
                .post('/api/users')
                .send(validUser)
                .expect(201);

            expect(response.body.success).toBe(true);
            expect(response.body.data.firstName).toBe('John');
            expect(response.body.data.fullName).toBe('John Doe');
            expect(response.body.data.age).toBeGreaterThan(30);
        });

        it('should fail with missing required fields', async () => {
            const response = await request(app)
                .post('/api/users')
                .send({ firstName: 'John' })
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('required');
        });

        it('should fail with invalid email', async () => {
            const invalidUser = { ...validUser, email: 'invalid-email' };
            const response = await request(app)
                .post('/api/users')
                .send(invalidUser)
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('valid email');
        });
    });

    describe('GET /api/users', () => {
        it('should get all users', async () => {
            await User.create(validUser);
            
            const response = await request(app)
                .get('/api/users')
                .expect(200);

            expect(response.body.success).toBe(true);
            expect(response.body.count).toBe(1);
            expect(response.body.data[0].firstName).toBe('John');
        });
    });

    describe('GET /api/users/:id', () => {
        it('should get a user by id', async () => {
            const user = await User.create(validUser);
            
            const response = await request(app)
                .get(`/api/users/${user._id}`)
                .expect(200);

            expect(response.body.success).toBe(true);
            expect(response.body.data.firstName).toBe('John');
        });

        it('should return 404 for non-existent user', async () => {
            const fakeId = new mongoose.Types.ObjectId();
            
            const response = await request(app)
                .get(`/api/users/${fakeId}`)
                .expect(404);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toBe('User not found');
        });
    });
});