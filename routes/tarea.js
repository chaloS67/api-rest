const express = require('express');
const router = express.Router();

const {
  obtenerTareaPorId
} = require('../controllers/tareaController');

router.get('/tareas/:id', obtenerTareaPorId);

module.exports = router;


