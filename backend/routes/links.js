const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/linkController');

router.post('/', auth, [body('originalUrl').isURL()], ctrl.createLink);
router.get('/', auth, ctrl.listLinks);
router.get('/:id', auth, ctrl.getLink);
router.delete('/:id', auth, ctrl.deleteLink);

module.exports = router;
