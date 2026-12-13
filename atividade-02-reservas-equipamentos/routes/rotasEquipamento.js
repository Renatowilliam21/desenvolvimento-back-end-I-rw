var express = require('express');
var router = express.Router();
var controllerEquipamento = require('../controller/controllerEquipamento.js')

/* GET Consulta Equipamento. */
router.get('/consulta/:id', controllerEquipamento.consulta);

module.exports = router;
