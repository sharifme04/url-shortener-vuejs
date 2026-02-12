const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const ctrl = require('../controllers/authController');
const auth = require('../middleware/auth');

router.post('/register', [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 6 })], ctrl.register);
router.post('/login', [body('email').isEmail(), body('password').exists()], ctrl.login);
router.get('/me', auth, ctrl.me);

module.exports = router;
