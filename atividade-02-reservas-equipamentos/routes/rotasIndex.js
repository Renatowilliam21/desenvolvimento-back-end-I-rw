var express = require('express');
var router = express.Router();
var controllerIndex = require('../controller/controllerIndex.js')

/* GET home page. */
router.get('/', controllerIndex.get_tela_principal);

/* POST pesquisa de equipamentos. */
router.post('/', controllerIndex.post_tela_principal);

module.exports = router;
