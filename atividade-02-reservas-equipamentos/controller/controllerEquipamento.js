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

// função responsável pela exibição do formulário de alteração da quantidade disponível
exports.altera_get = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id
    var equipamento = await Equipamento.findById(id, { nome: 1, quantidade_disponivel: 1 })

    const contexto = {
        titulo_pagina: "Alteração de Quantidade Disponível",
        equipamento: equipamento,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('alteraEquipamento', contexto)
}

// função responsável por receber o formulário e atualizar apenas a quantidade disponível
exports.altera_post = async function (req, res) {
    var id = req.params.id

    // atualiza somente o campo quantidade_disponivel (o Mongoose converte o texto para número)
    await Equipamento.updateOne(
        { _id: id },
        { quantidade_disponivel: req.body.quantidade_disponivel },
    )

    // redireciona para a tela de detalhes do equipamento
    res.redirect('/equipamento/consulta/' + id)
}

// função responsável pelo dashboard de equipamentos (contagens feitas por consultas ao banco)
exports.dashboard = async function (req, res) {
    const contexto = {
        titulo_pagina: "Dashboard de Equipamentos",
        total: await Equipamento.countDocuments({}),
        indisponiveis: await Equipamento.countDocuments({ quantidade_disponivel: 0 }),
        baixa_disponibilidade: await Equipamento.countDocuments({ quantidade_disponivel: { $gt: 0, $lt: 3 } }),
        disponiveis: await Equipamento.countDocuments({ quantidade_disponivel: { $gte: 3 } }),
        audio: await Equipamento.countDocuments({ categoria: 'AUDIO' }),
        video: await Equipamento.countDocuments({ categoria: 'VIDEO' }),
        informatica: await Equipamento.countDocuments({ categoria: 'INFORMATICA' }),
    }

    // renderiza o arquivo dentro da pasta view
    res.render('dashboardEquipamento', contexto)
}
