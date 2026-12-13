// importação dos modelos de dados
const Equipamento = require('../model/modelosNaoRelacionais.js');
const { Participante, Espaco, Reserva } = require('../model/modelosRelacionais.js');

// e-mail do participante que simula o usuário autenticado (cadastrado no povoamento)
const EMAIL_PARTICIPANTE = 'ana.martins@email.com'

// função responsável pela exibição do formulário de reserva
exports.cria_get = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id_equipamento
    // recupera apenas os campos necessários do equipamento
    var equipamento = await Equipamento.findById(id, { nome: 1, categoria: 1, quantidade_disponivel: 1 })
    var espacos = await Espaco.findAll()

    const contexto = {
        titulo_pagina: "Realização de Reserva",
        equipamento: equipamento,
        disponivel: equipamento.quantidade_disponivel > 0,
        espacos: espacos,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('criaReserva', contexto)
}
