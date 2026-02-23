const mongoose = require('mongoose');
const procurementSchema = new mongoose.Schema({
    produceName: { type: String, required: true }, // Alpha-numeric
    produceType: { type: String, required: true, minlength: 2 }, // Alphabetic only
    date: { type: Date, required: true },
    time: { type: String, required: true },
    tonnage: { type: Number, required: true, min: 100 }, // Min 3 digits
    cost: { type: Number, required: true, min: 10000 }, // Min 5 digits
    dealerName: { type: String, required: true, minlength: 2 },
    branch: { type: String, enum: ['Maganjo', 'Matugga'], required: true },
    contact: { type: String, required: true },
    sellingPrice: { type: Number, required: true }
});
module.exports = mongoose.model('Procurement', procurementSchema);