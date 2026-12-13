// importação do modelo de equipamentos (MongoDB)
const Equipamento = require('../model/modelosNaoRelacionais.js');

// função responsável pela consulta dos detalhes de um equipamento
exports.consulta = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    var equipamento = await Equipamento.findById(id)

    const contexto = {
        titulo_pagina: "Detalhes do Equipamento",
        equipamento: equipamento,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('consultaEquipamento', contexto)
}
