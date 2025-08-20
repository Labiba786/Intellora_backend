const Device = require("../models/Device");

const runInactivitySweep = async () => {
    try {
        const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000); // 24 hours ago

        const result = await Device.updateMany(
            {
                status: "active",
                $or: [
                    { last_active_at: { $lt: cutoff } },
                    { last_active_at: null }
                ]
            },
            { $set: { status: "inactive" } }
        );

        console.log(`🧹 Inactivity sweep ran at ${new Date().toISOString()}`);
        console.log(`📊 Updated ${result.modifiedCount} devices to inactive`);
    } catch (error) {
        console.error('❌ Error in inactivity sweep:', error);
    }
};

module.exports = () => {
    // Run every 15 minutes
    setInterval(runInactivitySweep, 15 * 60 * 1000);
    
    // Run once on startup
    runInactivitySweep().catch(console.error);
    
    console.log('✨ Inactivity check job initialized');
};