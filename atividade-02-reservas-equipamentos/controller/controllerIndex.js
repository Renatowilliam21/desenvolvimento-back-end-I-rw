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

// função responsável pela pesquisa de equipamentos pelo nome
exports.post_tela_principal = async function (req, res) {
    const termo = req.body.termo

    // se o termo estiver vazio, volta para a listagem principal
    if (termo === undefined || termo.trim() === '') {
        return res.redirect('/');
    }

    // pesquisa de texto utilizando o índice criado no modelo (campo nome)
    const equipamentos = await Equipamento.find(
        { $text: { $search: termo } },
        { nome: 1, categoria: 1, quantidade_disponivel: 1 },
        { sort: { nome: 1 }, limit: 6 }
    )

    const contexto = {
        titulo_pagina: `Resultados para "${termo}"`,
        equipamentos: equipamentos,
        pesquisa: true,
        termo: termo,
    }

    // reutiliza o arquivo index.hbs
    res.render('index', contexto);
}
