const router = require('express').Router();
const Quote = require('../models/Quote');
const { getAllQuotes } = require('../providers');

router.post('/', async (req, res, next) => {
  try {
    const { vehicle, customer } = req.body;
    if (!vehicle?.exShowroom || !vehicle?.regYear || !vehicle?.cc)
      return res.status(400).json({ message: 'Vehicle value, year and cc are required' });
    if (!/^[6-9]\d{9}$/.test(customer?.mobile || ''))
      return res.status(400).json({ message: 'Enter a valid 10 digit mobile number' });
    const results = (await getAllQuotes(vehicle)).sort((a, b) => a.base - b.base);
    const quote = await Quote.create({ vehicle, customer, results });
    res.status(201).json(quote);
  } catch (e) { next(e); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const quote = await Quote.findById(req.params.id);
    if (!quote) return res.status(404).json({ message: 'Quote not found' });
    res.json(quote);
  } catch (e) { next(e); }
});

module.exports = router;
