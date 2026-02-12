const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/analyticsController');

router.get('/clicks/:linkId', auth, ctrl.clicksForLink);

module.exports = router;
