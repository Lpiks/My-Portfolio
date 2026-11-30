const mongoose = require('mongoose');

const visitSchema = new mongoose.Schema(
    {
        sessionId: { type: String, index: true },
        ip: { type: String, default: 'Unknown' },
        country: { type: String, default: 'Unknown' },
        region: { type: String, default: '' },
        city: { type: String, default: '' },
        isp: { type: String, default: '' },
        browser: { type: String, default: 'Unknown' },
        os: { type: String, default: 'Unknown' },
        device: { type: String, enum: ['Desktop', 'Mobile', 'Tablet'], default: 'Desktop' },
        referrer: { type: String, default: 'Direct' },
        path: { type: String, required: true, index: true },
        pageTitle: { type: String, default: '' },
        projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', default: null },
        durationSeconds: { type: Number, default: 0 },
        screen: { type: String, default: '' },
        language: { type: String, default: '' },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Visit', visitSchema);
