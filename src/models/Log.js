const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
    device_id: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Device', 
        required: true 
    },
    event: { 
        type: String, 
        required: true, 
        enum: ['units_consumed', 'on', 'off', 'error', 'custom'] 
    },
    value: { 
        type: Number, 
        default: null 
    },
    timestamp: { 
        type: Date, 
        default: Date.now 
    }
}, { 
    timestamps: true
});

logSchema.methods.toJSON = function() {
    const log = this.toObject();
    delete log.__v;
    delete log.createdAt;
    delete log.updatedAt;
    delete log.device_id;
    return log;
};

module.exports = mongoose.model('Log', logSchema);