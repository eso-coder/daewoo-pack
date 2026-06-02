const express = require('express');
const router  = express.Router();
const Contact = require('../models/Contact');

/* ── Admin guard ── */
function adminOnly(req, res, next) {
  const key = req.headers['x-admin-key'];
  if (!key || key !== process.env.ADMIN_KEY) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

/* ── Phone validation: Uzbekistan formats ── */
function isValidPhone(phone) {
  const clean = String(phone).replace(/[\s\-\(\)]/g, '');
  return /^(\+998|998|0)\d{9}$/.test(clean);
}

/* ── Email validation ── */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ════════════════════════════════════════
   POST /api/contact  — public
════════════════════════════════════════ */
router.post('/', async (req, res) => {
  try {
    const {
      companyName, fullName, phone, email,
      productType, monthlyVolume, message,
      productName, requestType,
    } = req.body;

    const errors = [];

    if (!String(companyName || '').trim()) {
      errors.push('Kompaniya nomi kiritilishi shart');
    }
    if (!String(fullName || '').trim()) {
      errors.push("To'liq ism kiritilishi shart");
    }
    if (!String(phone || '').trim()) {
      errors.push('Telefon raqami kiritilishi shart');
    } else if (!isValidPhone(phone)) {
      errors.push("Telefon raqami noto'g'ri formatda (+998XXXXXXXXX)");
    }
    if (email && email.trim() && !isValidEmail(email)) {
      errors.push("Email manzil noto'g'ri formatda");
    }

    if (errors.length) {
      return res.status(400).json({ success: false, message: 'Validation xatosi', errors });
    }

    const contact = await Contact.create({
      companyName: companyName.trim(),
      fullName:    fullName.trim(),
      phone:       phone.trim(),
      email:       email ? email.trim() : undefined,
      productType,
      monthlyVolume,
      message:     message ? String(message).slice(0, 500) : undefined,
      productName,
      requestType: requestType || 'buyurtma',
    });

    res.status(201).json({
      success: true,
      message: "Murojaatingiz qabul qilindi. Menejer 1 ish kuni ichida bog'lanadi",
      data: { id: contact._id },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Xatolik yuz berdi', errors: [err.message] });
  }
});

/* ════════════════════════════════════════
   GET /api/contact  — admin
════════════════════════════════════════ */
router.get('/', adminOnly, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;

    const skip   = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Contact.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Contact.countDocuments(query),
    ]);

    res.json({
      success: true,
      data,
      total,
      page:       Number(page),
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ════════════════════════════════════════
   GET /api/contact/:id  — admin
════════════════════════════════════════ */
router.get('/:id', adminOnly, async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id).lean();
    if (!contact) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: contact });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ════════════════════════════════════════
   PUT /api/contact/:id/status  — admin
════════════════════════════════════════ */
router.put('/:id/status', adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).lean();
    if (!contact) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: contact });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* ════════════════════════════════════════
   DELETE /api/contact/:id  — admin (hard delete)
════════════════════════════════════════ */
router.delete('/:id', adminOnly, async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
