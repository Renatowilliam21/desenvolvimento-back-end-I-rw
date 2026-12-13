var express = require('express');
var router = express.Router();
var controllerPovoamento = require('../controller/controllerPovoamento.js')

/* GET Povoamento dos bancos de dados. */
router.get('/', controllerPovoamento.povoamento);

module.exports = router;
