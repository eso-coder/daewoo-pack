const express = require('express');
const router  = express.Router();
const Partner = require('../models/Partner');

/* ── Admin guard ── */
function adminOnly(req, res, next) {
  const key = req.headers['x-admin-key'];
  if (!key || key !== process.env.ADMIN_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

/* ── GET /api/partners ── */
router.get('/', async (req, res) => {
  try {
    const { featured, industry } = req.query;
    const query = { isActive: true };

    if (featured === 'true') {
      query.isFeatured = true;
    }

    if (industry && industry !== 'all') {
      query.industry = industry;
    }

    const data = await Partner.find(query)
      .sort({ isFeatured: -1, since: 1 })
      .lean();

    res.json({ success: true, data, total: data.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── GET /api/partners/:id ── */
router.get('/:id', async (req, res) => {
  try {
    const partner = await Partner.findById(req.params.id).lean();
    if (!partner || !partner.isActive) {
      return res.status(404).json({ success: false, message: 'Partner not found' });
    }
    res.json({ success: true, data: partner });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── POST /api/partners ── */
router.post('/', adminOnly, async (req, res) => {
  try {
    const partner = await Partner.create(req.body);
    res.status(201).json({ success: true, data: partner });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* ── PUT /api/partners/:id ── */
router.put('/:id', adminOnly, async (req, res) => {
  try {
    const partner = await Partner.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).lean();
    if (!partner) {
      return res.status(404).json({ success: false, message: 'Partner not found' });
    }
    res.json({ success: true, data: partner });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* ── DELETE /api/partners/:id  (soft delete) ── */
router.delete('/:id', adminOnly, async (req, res) => {
  try {
    const partner = await Partner.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!partner) {
      return res.status(404).json({ success: false, message: 'Partner not found' });
    }
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
