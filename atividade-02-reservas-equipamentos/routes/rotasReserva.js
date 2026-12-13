var express = require('express');
var router = express.Router();
var controllerReserva = require('../controller/controllerReserva.js')

/* GET Cria Reserva. */
router.get('/cria/:id_equipamento', controllerReserva.cria_get);

/* POST Cria Reserva. */
router.post('/cria/:id_equipamento', controllerReserva.cria_post);

/* GET Confirmação da Reserva. */
router.get('/confirmacao/:id_reserva', controllerReserva.confirmacao);

/* GET Gerenciamento de Reservas. */
router.get('/gerencia', controllerReserva.gerencia);

/* GET Altera Status da Reserva. */
router.get('/status/:id_reserva/:novo_status', controllerReserva.altera_status);

module.exports = router;
