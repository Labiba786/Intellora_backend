const express = require("express");
const router = express.Router();
const deviceController = require("../controllers/deviceController");
const { registerDeviceSchema, updateDeviceSchema, heartbeatSchema } = require("../validators/deviceValidator");
const validateRequest = require("../middleware/validateRequest");
const { protect } = require("../middleware/authMiddleware");

// Device routes
router.post("/", protect, validateRequest(registerDeviceSchema), deviceController.registerDevice);
router.get("/", protect, deviceController.getDevices);
router.patch("/:id", protect, validateRequest(updateDeviceSchema), deviceController.updateDevice);
router.delete("/:id", protect, deviceController.deleteDevice);
router.post("/:id/heartbeat", protect, validateRequest(heartbeatSchema), deviceController.deviceHeartbeat);

// Log routes
router.post("/:id/logs", protect, deviceController.createLog);
router.get("/:id/logs", protect, deviceController.getLogs);
router.get("/:id/usage", protect, deviceController.getUsage);

module.exports = router;