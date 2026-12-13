const router = require('express').Router();
const Policy = require('../models/Policy');
const { insurers } = require('../providers');

// Simulated gateway. Replace the block marked GATEWAY with Razorpay / PayU / Juspay server SDK calls.
router.post('/:policyId/pay', async (req, res, next) => {
  try {
    const policy = await Policy.findById(req.params.policyId);
    if (!policy) return res.status(404).json({ message: 'Policy not found' });
    if (policy.status === 'ACTIVE') return res.json(policy);

    const { method, cardNumber, upiId } = req.body;
    // ---- GATEWAY ----
    const failed = (method === 'card' && String(cardNumber || '').replace(/\s/g, '').endsWith('0000'))
      || (method === 'upi' && !/^[\w.\-]+@[\w]+$/.test(upiId || ''));
    // -----------------
    if (failed) {
      policy.status = 'PAYMENT_FAILED';
      await policy.save();
      return res.status(402).json({ message: 'Payment failed. Please retry with another method.' });
    }

    const code = insurers.find(i => i.id === policy.insurerId)?.code || 'POL';
    const start = new Date(); start.setDate(start.getDate() + 1); start.setHours(0, 0, 0, 0);
    const end = new Date(start); end.setFullYear(end.getFullYear() + 1); end.setDate(end.getDate() - 1);

    policy.policyNumber = `${code}${Date.now().toString().slice(-8)}${Math.floor(10 + Math.random() * 90)}`;
    policy.startDate = start; policy.endDate = end;
    policy.status = 'ACTIVE';
    policy.payment = { txnId: 'TXN' + Date.now(), method, amount: policy.premium.total, paidAt: new Date() };
    await policy.save();
    res.json(policy);
  } catch (e) { next(e); }
});

module.exports = router;
