const router = require('express').Router();
const { login, logout, estadoSesion } = require('../controllers/authController');
router.post('/login', login);
router.post('/logout', logout);
router.get('/session', estadoSesion);
module.exports = router;
