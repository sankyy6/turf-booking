const express = require('express');
const {
  createTurf,
  getTurfs,
  getTurfById,
  updateTurf,
  deleteTurf,
} = require('../controllers/turfController');
const authMiddleware = require('../middlewares/auth');

const router = express.Router();

router.post('/', authMiddleware, createTurf);
router.get('/', getTurfs);
router.get('/:id', getTurfById);
router.put('/:id', authMiddleware, updateTurf);
router.delete('/:id', authMiddleware, deleteTurf);

module.exports = router;
