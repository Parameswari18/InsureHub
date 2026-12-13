const mongoose = require('mongoose');
const quoteSchema = new mongoose.Schema({
  customer: { name: String, mobile: String, email: String },
  vehicle: {
    type: { type: String, enum: ['car', 'bike'], default: 'car' },
    make: String, model: String, cc: Number, regYear: Number,
    regNo: String, exShowroom: Number, ncb: { type: Number, default: 0 }, city: String
  },
  results: { type: Array, default: [] }
}, { timestamps: true });
module.exports = mongoose.model('Quote', quoteSchema);
