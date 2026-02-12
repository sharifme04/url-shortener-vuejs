const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/redirectController');

router.get('/:code', ctrl.redirect);

module.exports = router;
