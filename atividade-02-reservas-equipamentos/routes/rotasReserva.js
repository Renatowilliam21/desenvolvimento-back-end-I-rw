var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js')

/* GET Cria Reserva. */
router.get('/cria/:id_equipamento', controllerReserva.cria_get);

/* POST Cria Reserva. */
router.post('/cria/:id_equipamento', controllerReserva.cria_post);

/* GET Confirmação da Reserva. */
router.get('/confirmacao/:id_reserva', controllerReserva.confirmacao);

module.exports = router;
