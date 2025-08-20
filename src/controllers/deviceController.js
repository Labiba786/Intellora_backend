const Device = require("../models/Device");
const Log = require('../models/Log');
const mongoose = require('mongoose');

const deviceController = {
    registerDevice: async (req, res) => {
        try {
            const { name, type, status } = req.body;
            const device = await Device.create({
                name,
                type,
                status,
                owner_id: req.user.id
            });
            res.status(201).json({
                success: true,
                device
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    },

    getDevices: async (req, res) => {
        try {
            const devices = await Device.find({ owner_id: req.user.id });
            res.json({ success: true, devices });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    },

    updateDevice: async (req, res) => {
        try {
            const device = await Device.findOneAndUpdate(
                { _id: req.params.id, owner_id: req.user.id },
                req.body,
                { new: true }
            );
            if (!device) {
                return res.status(404).json({ success: false, message: "Device not found" });
            }
            res.json({ success: true, device });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    },

    deleteDevice: async (req, res) => {
        try {
            const device = await Device.findOneAndDelete({
                _id: req.params.id,
                owner_id: req.user.id
            });
            if (!device) {
                return res.status(404).json({ success: false, message: "Device not found" });
            }
            res.json({ success: true, message: "Device deleted successfully" });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    },

    deviceHeartbeat: async (req, res) => {
        try {
            const device = await Device.findOneAndUpdate(
                { _id: req.params.id, owner_id: req.user.id },
                { 
                    last_active_at: new Date(),
                    status: 'active'
                },
                { new: true }
            );

            if (!device) {
                return res.status(404).json({
                    success: false,
                    message: 'Device not found'
                });
            }

            res.json({
                success: true,
                device
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    createLog: async (req, res) => {
        try {
            const log = await Log.create({
                device_id: req.params.id,
                ...req.body
            });
            res.status(201).json({
                success: true,
                log
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    },

    getLogs: async (req, res) => {
        try {
            const { limit = 10, page = 1, sort = 'desc', event } = req.query;
            const query = { device_id: req.params.id };
            
            if (event) query.event = event;
            
            const logs = await Log.find(query)
                .sort({ createdAt: sort })
                .limit(parseInt(limit))
                .skip((page - 1) * limit)
                .lean();

            // Transform logs to match required format
            const formattedLogs = logs.map(log => ({
                id: log._id.toString(),
                event: log.event,
                value: log.value,
                timestamp: log.timestamp
            }));

            res.json({
                success: true,
                logs: formattedLogs
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    },

    getUsage: async (req, res) => {
    try {
      console.log("Fetching usage for device: ", req.params.id);
      const { range } = req.query;
      const startDate = new Date();

      switch (range) {
        case "24h":
          startDate.setHours(startDate.getHours() - 24);
          break;
        case "7d":
          startDate.setDate(startDate.getDate() - 7);
          break;
        case "30d":
          startDate.setDate(startDate.getDate() - 30);
          break;
      }
      console.log("Start Date: ", startDate);
      const logs = await Log.find({
        device_id: new mongoose.Types.ObjectId(req.params.id), // 🔑 fix
        event: "units_consumed",
        timestamp: { $gte: startDate },
      });
      console.log("Logs: ",logs);
      const totalUnits = logs.reduce((sum, log) => sum + (log.value || 0), 0);

      res.json({
        success: true,
        device_id: req.params.id,
        usage: totalUnits,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

};

module.exports = deviceController;