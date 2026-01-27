const {getProfile,saveProfile} = require('../controllers/profileController')
const authMiddleware = require('../middlewares/authMiddleware')
const router = require('express').Router();

router.get('/',authMiddleware,getProfile);
router.put('/',authMiddleware,saveProfile);

module.exports = router
