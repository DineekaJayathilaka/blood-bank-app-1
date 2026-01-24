const ContactMessage = require('../models/contactMessageModel');

// POST /api/v1/contact
const createContactMessage = async (req, res) => {
  try {
    const { name, email, mobile, message } = req.body;

    if (!name || !email || !mobile || !message) {
      return res.status(400).send({ success: false, message: 'All fields are required' });
    }

    const saved = await ContactMessage.create({ name, email, mobile, message });
    return res.status(201).send({ success: true, message: 'Message received', data: saved });
  } catch (error) {
    console.error('createContactMessage error:', error);
    return res.status(500).send({ success: false, message: 'Server error', error: error.message });
  }
};

// GET /api/v1/contact (admin-only in future)
const listContactMessages = async (_req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    return res.status(200).send({ success: true, data: messages });
  } catch (error) {
    console.error('listContactMessages error:', error);
    return res.status(500).send({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { createContactMessage, listContactMessages }; 