// const express = require("express");
// const router = express.Router({ mergeParams: true });
// const logController = require("../controllers/logController");
// const { protect } = require("../middleware/authMIddleware");
// const deviceOwner = require("../middleware/device");
// const validateRequest = require("../middleware/validateRequest");
// const validateQuery = require("../middleware/validateQuery");
// const { createLogSchema, getLogsQuerySchema, getUsageQuerySchema } = require("../validators/logValidator");

// // All routes require auth and verified ownership of device
// router.post("/:id/logs", protect, deviceOwner, validateRequest(createLogSchema), logController.createLog);
// router.get("/:id/logs", protect, deviceOwner, validateQuery(getLogsQuerySchema), logController.getLogs);
// router.get("/:id/usage", protect, deviceOwner, validateQuery(getUsageQuerySchema), logController.getUsage);

// module.exports = router;
