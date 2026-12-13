const router = require('express').Router();
const Policy = require('../models/Policy');
const Quote = require('../models/Quote');
const { insurers } = require('../providers');
const { totals } = require('../providers/calculator');
const pdf = require('../utils/policyPdf');

// Create proposal (policy in PENDING_PAYMENT)
router.post('/proposal', async (req, res, next) => {
  try {
    const { quoteId, insurerId, addOns = [], customer, vehicleExtra, nominee } = req.body;
    const quote = await Quote.findById(quoteId);
    const ins = insurers.find(i => i.id === insurerId);
    const result = quote?.results.find(r => r.insurerId === insurerId);
    if (!quote || !ins || !result) return res.status(404).json({ message: 'Quote or insurer not found' });
    if (!customer?.name || !customer?.dob || !vehicleExtra?.chassisNo || !vehicleExtra?.engineNo || !nominee?.name)
      return res.status(400).json({ message: 'Please fill all mandatory proposal fields' });

    const policy = await Policy.create({
      quoteId, insurerId, insurerName: ins.name, insurerColor: ins.color,
      customer: { ...quote.customer, ...customer },
      vehicle: { ...quote.vehicle, ...vehicleExtra, regNo: vehicleExtra.regNo || quote.vehicle.regNo, idv: result.idv },
      nominee, addOns,
      premium: totals(result, addOns)
    });
    res.status(201).json(policy);
  } catch (e) { next(e); }
});

// Track policy by number + mobile
router.get('/track/search', async (req, res, next) => {
  try {
    const { policyNumber, mobile } = req.query;
    const policy = await Policy.findOne({ policyNumber: (policyNumber || '').trim().toUpperCase(), 'customer.mobile': mobile });
    if (!policy) return res.status(404).json({ message: 'No policy found for these details' });
    res.json(policy);
  } catch (e) { next(e); }
});

router.get('/:id/download', async (req, res, next) => {
  try {
    const policy = await Policy.findById(req.params.id);
    if (!policy || policy.status !== 'ACTIVE') return res.status(404).json({ message: 'Active policy not found' });
    pdf(policy, res);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const policy = await Policy.findById(req.params.id);
    if (!policy) return res.status(404).json({ message: 'Policy not found' });
    res.json(policy);
  } catch (e) { next(e); }
});

module.exports = router;
