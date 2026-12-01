const express = require('express');
const router = express.Router();
const {
    obtenerMobiliario,
    crearMobiliario,
    editarMobiliario
} = require('../controllers/mobiliario.controller');

router.get('/', obtenerMobiliario);
router.post('/', crearMobiliario);
router.put('/:id', editarMobiliario);

module.exports = router;