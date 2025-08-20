const Joi = require("joi");

exports.registerDeviceSchema = Joi.object({
  name: Joi.string().min(2),
  type: Joi.string().valid("light", "fan", "ac", "sensor", "other").insensitive(),
  status: Joi.string().valid("active", "inactive").default("inactive"),
});

exports.updateDeviceSchema = Joi.object({
  name: Joi.string().min(2),
  type: Joi.string().valid("light", "fan", "ac", "sensor", "other"),
  status: Joi.string().valid("active", "inactive"),
});

exports.heartbeatSchema = Joi.object({
  status: Joi.string().valid("active", "inactive"),
});
