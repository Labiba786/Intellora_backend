const Device = require('../models/Device');

const deviceOwner = async (req, res, next) => {
    try {
        const device = await Device.findOne({
            _id: req.params.id,
            owner_id: req.user.id
        });

        if (!device) {
            return res.status(404).json({
                status: 'error',
                message: 'Device not found or unauthorized'
            });
        }

        // Add device to request object for potential future use
        req.device = device;
        next();
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Error checking device ownership'
        });
    }
};

module.exports = deviceOwner;