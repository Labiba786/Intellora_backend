const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'inactive'
    },
    last_active_at: {
        type: Date,
        default: null
    },
    owner_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { 
    timestamps: true 
});

// Method to clean the document for response
deviceSchema.methods.toJSON = function() {
    const device = this.toObject();
    delete device.__v;
    delete device.createdAt;
    delete device.updatedAt;
    return device;
};

module.exports = mongoose.model('Device', deviceSchema);