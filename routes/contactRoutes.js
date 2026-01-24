const express = require('express');
const { createContactMessage, listContactMessages } = require('../controller/contactController');

const router = express.Router();

// Create a contact message
router.post('/', createContactMessage);

// List contact messages (could be protected later)
router.get('/', listContactMessages);

module.exports = router; 