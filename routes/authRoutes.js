const express = require('express');
const router = express.Router();
const {
  registerPage,
  loginPage,
  register,
  login,
  logout,
} = require('../controllers/authController');

router.get('/register', registerPage);
router.post('/register', register);
router.get('/login', loginPage);
router.post('/login', login);
router.get('/logout', logout);

module.exports = router;
