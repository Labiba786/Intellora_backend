const Joi = require('joi');

const createLogSchema = Joi.object({
    event: Joi.string().required().valid('units_consumed', 'on', 'off', 'error', 'custom'),
    value: Joi.number().when('event', {
        is: 'units_consumed',
        then: Joi.required()
    }),
    message: Joi.string().when('event', {
        is: 'custom',
        then: Joi.required()
    })
});

const getLogsQuerySchema = Joi.object({
    limit: Joi.number().integer().min(1).max(100).default(10),
    page: Joi.number().integer().min(1).default(1),
    sort: Joi.string().valid('asc', 'desc').default('desc'),
    event: Joi.string().valid('units_consumed', 'on', 'off', 'error', 'custom')
});

const getUsageQuerySchema = Joi.object({
    range: Joi.string().valid('24h', '7d', '30d').default('24h'),
    type: Joi.string().valid('sum', 'average').default('sum')
});

module.exports = {
    createLogSchema,
    getLogsQuerySchema,
    getUsageQuerySchema
};