var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js')

/* GET Cria Reserva. */
router.get('/cria/:id_equipamento', controllerReserva.cria_get);

module.exports = router;
