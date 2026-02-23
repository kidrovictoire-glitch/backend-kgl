const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
    saleType: { type: String, enum: ['cash', 'credit'], required: true },
    produceName: { type: String, required: true },
    tonnage: { type: Number, required: true },
    salesAgentName: { type: String, required: true },
    date: { type: Date, required: true },
    // Cash specific fields
    amountPaid: { type: Number, min: 10000 }, 
    buyerName: { type: String },
    // Credit specific fields
    nationalID: { type: String }, // NIN
    location: { type: String },
    dueDate: { type: Date },
    amountDue: { type: Number, min: 10000 }
});

module.exports = mongoose.model('Sale', saleSchema);