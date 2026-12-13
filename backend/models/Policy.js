const mongoose = require('mongoose');
const policySchema = new mongoose.Schema({
  quoteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quote' },
  insurerId: String, insurerName: String, insurerColor: String,
  customer: { name: String, mobile: String, email: String, dob: String, address: String, pincode: String },
vehicle: {
  type: { type: String }, make: String, model: String, cc: Number, regYear: Number,
  regNo: String, chassisNo: String, engineNo: String, prevInsurer: String, idv: Number
},
  nominee: { name: String, relation: String, age: Number },
  addOns: [String],
  premium: { od: Number, tp: Number, ncbDiscount: Number, addOns: Number, gst: Number, total: Number },
  status: { type: String, enum: ['PENDING_PAYMENT', 'ACTIVE', 'PAYMENT_FAILED'], default: 'PENDING_PAYMENT' },
  policyNumber: { type: String, index: true },
  startDate: Date, endDate: Date,
  payment: { txnId: String, method: String, amount: Number, paidAt: Date }
}, { timestamps: true });
module.exports = mongoose.model('Policy', policySchema);
