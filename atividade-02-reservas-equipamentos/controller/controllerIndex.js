// importação do modelo de equipamentos (MongoDB)
const Equipamento = require('../model/modelosNaoRelacionais.js');

// cria e já exporta a função que será responsável pela tela principal
exports.get_tela_principal = async function (req, res) {
    // lista os 6 primeiros equipamentos por ordem de nome, recuperando apenas os campos necessários
    const equipamentos = await Equipamento.find(
        {},
        { nome: 1, categoria: 1, quantidade_disponivel: 1 },
        { sort: { nome: 1 }, limit: 6 }
    )

    const contexto = {
        titulo_pagina: "Centro de Atividades",
        equipamentos: equipamentos,
    }

    // renderiza o arquivo index.hbs, dentro da pasta view
    res.render('index', contexto);
}
