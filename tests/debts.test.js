import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import app from '../server.js';
import User from '../models/Users.js';
import Debt from '../models/Debt.js';

let mongoServer;
let testUser;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
});

afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

beforeEach(async () => {
    testUser = await User.create({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        dateOfBirth: '1990-01-01',
        monthlyIncome: 5000,
        creditScore: 720
    });
});

afterEach(async () => {
    await User.deleteMany({});
    await Debt.deleteMany({});
});

describe('Debt API', () => {
    const validDebt = {
        creditorName: 'Chase Bank',
        debtType: 'credit_card',
        originalAmount: 5000,
        currentBalance: 3000,
        interestRate: 18.5,
        minimumPayment: 150,
        dueDate: '2024-12-01'
    };

    describe('POST /api/debts', () => {
        it('should create a debt with valid data', async () => {
            const debtData = { ...validDebt, userId: testUser._id };
            
            const response = await request(app)
                .post('/api/debts')
                .send(debtData)
                .expect(201);

            expect(response.body.success).toBe(true);
            expect(response.body.data.creditorName).toBe('Chase Bank');
            expect(response.body.data.paymentProgress).toBe(40); // 2000/5000 = 40%
            expect(response.body.data.userId.firstName).toBe('John');
        });

        it('should fail with invalid debt type', async () => {
            const invalidDebt = { ...validDebt, userId: testUser._id, debtType: 'invalid_type' };
            
            const response = await request(app)
                .post('/api/debts')
                .send(invalidDebt)
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('Invalid debt type');
        });

        it('should fail with negative balance', async () => {
            const invalidDebt = { ...validDebt, userId: testUser._id, currentBalance: -100 };
            
            const response = await request(app)
                .post('/api/debts')
                .send(invalidDebt)
                .expect(400);

            expect(response.body.success).toBe(false);
            expect(response.body.message).toContain('cannot be negative');
        });
    });

    describe('GET /api/debts', () => {
        it('should get all debts', async () => {
            const debtData = { ...validDebt, userId: testUser._id };
            await Debt.create(debtData);
            
            const response = await request(app)
                .get('/api/debts')
                .expect(200);

            expect(response.body.success).toBe(true);
            expect(response.body.count).toBe(1);
            expect(response.body.data[0].creditorName).toBe('Chase Bank');
        });

        it('should filter debts by userId', async () => {
            const debtData = { ...validDebt, userId: testUser._id };
            await Debt.create(debtData);
            
            const response = await request(app)
                .get(`/api/debts?userId=${testUser._id}`)
                .expect(200);

            expect(response.body.success).toBe(true);
            expect(response.body.count).toBe(1);
        });
    });
});