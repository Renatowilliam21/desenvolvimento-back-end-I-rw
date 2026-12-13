var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js')

/* GET Consulta Equipamento. */
router.get('/consulta/:id', controllerEquipamento.consulta);

/* GET Altera quantidade disponível. */
router.get('/altera/:id', controllerEquipamento.altera_get);

/* POST Altera quantidade disponível. */
router.post('/altera/:id', controllerEquipamento.altera_post);

/* GET Dashboard de Equipamentos. */
router.get('/dashboard', controllerEquipamento.dashboard);

module.exports = router;
