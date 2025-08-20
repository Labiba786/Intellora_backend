const request = require('supertest');
const app = require('../src/app');
const Log = require('../src/models/Log');
const { setupDatabase, sampleUser, sampleDevice } = require('./fixtures/db');
const mongoose = require('mongoose');

beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI_TEST);
});

beforeEach(setupDatabase);

afterAll(async () => {
    await mongoose.connection.close();
});

describe('Log Endpoints', () => {
    test('Should create new log', async () => {
        const response = await request(app)
            .post(`/devices/${sampleDevice._id}/logs`)
            .set('Authorization', `Bearer ${sampleUser.tokens[0]}`)
            .send({
                event: 'units_consumed',
                value: 2.5
            })
            .expect(201);

        expect(response.body.success).toBe(true);
        expect(response.body.log.value).toBe(2.5);
    });

    test('Should get device logs', async () => {
        const response = await request(app)
            .get(`/devices/${sampleDevice._id}/logs`)
            .set('Authorization', `Bearer ${sampleUser.tokens[0]}`)
            .expect(200);

        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.logs)).toBe(true);
    });
});