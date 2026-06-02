const express = require('express');
const router  = express.Router();
const Contact = require('../models/Contact');
const Product = require('../models/Product');
const Partner = require('../models/Partner');

/* ── Admin guard ── */
function adminOnly(req, res, next) {
  const key = req.headers['x-admin-key'];
  if (!key || key !== process.env.ADMIN_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

/* ════════════════════════════════════════
   GET /api/admin/stats
════════════════════════════════════════ */
router.get('/stats', adminOnly, async (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const [
      totalContacts,
      yangiContacts,
      bugunContacts,
      totalProducts,
      totalPartners,
    ] = await Promise.all([
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'yangi' }),
      Contact.countDocuments({ createdAt: { $gte: todayStart } }),
      Product.countDocuments({ isActive: true }),
      Partner.countDocuments({ isActive: true }),
    ]);

    res.json({
      success: true,
      data: {
        contacts: {
          total: totalContacts,
          yangi: yangiContacts,
          bugun: bugunContacts,
        },
        products: { total: totalProducts },
        partners: { total: totalPartners },
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
