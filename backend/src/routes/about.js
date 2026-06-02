const express = require('express');
const router  = express.Router();
const About   = require('../models/About');

/* ── Admin guard ── */
function adminOnly(req, res, next) {
  const key = req.headers['x-admin-key'];
  if (!key || key !== process.env.ADMIN_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

/* ── GET /api/about ── */
router.get('/', async (req, res) => {
  try {
    const query = { isActive: true };
    if (req.query.type) query.type = req.query.type;
    const data = await About.find(query).sort({ order: 1 }).lean();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ── POST /api/about ── */
router.post('/', adminOnly, async (req, res) => {
  try {
    const item = await About.create(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* ── PUT /api/about/:id ── */
router.put('/:id', adminOnly, async (req, res) => {
  try {
    const item = await About.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).lean();
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* ── DELETE /api/about/:id  (soft delete) ── */
router.delete('/:id', adminOnly, async (req, res) => {
  try {
    const item = await About.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
