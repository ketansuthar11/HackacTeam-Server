const router = require('express').Router();
const authMiddleware = require('../middlewares/authMiddleware');
const {findTeammates} = require('../controllers/findTeammateController');

router.get('/',authMiddleware,findTeammates);

module.exports = router