const { signup, login } = require('../controllers/authController');
const { validateSignup, validateLogin } = require('../middlewares/inputValidation');
const router = require('express').Router();
router.post('/login', validateLogin, login);
router.post('/signup', validateSignup, signup);
module.exports = router;