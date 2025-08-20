const request = require('supertest');
const app = require('../src/app');
const Device = require('../src/models/Device');
const mongoose = require('mongoose');
const { setupDatabase, sampleUser, sampleDevice } = require('./fixtures/db');

beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI_TEST);
});

beforeEach(setupDatabase);

afterAll(async () => {
    await mongoose.connection.close();
});

describe('Device Endpoints', () => {
    test('Should create new device', async () => {
        const response = await request(app)
            .post('/devices')
            .set('Authorization', `Bearer ${sampleUser.tokens[0]}`)
            .send({
                name: 'Test Device',
                type: 'light',
                status: 'active'
            })
            .expect(201);

        expect(response.body.success).toBe(true);
        expect(response.body.device.name).toBe('Test Device');
    });

    test('Should get all devices', async () => {
        const response = await request(app)
            .get('/devices')
            .set('Authorization', `Bearer ${sampleUser.tokens[0]}`)
            .expect(200);

        expect(response.body.success).toBe(true);
        expect(response.body.devices).toHaveLength(1);
    });
});