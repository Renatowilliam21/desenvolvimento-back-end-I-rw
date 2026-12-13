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

// função responsável por receber o formulário e criar a reserva
exports.cria_post = async function (req, res) {
    //informação passada como parâmetro na url
    var id = req.params.id_equipamento
    var equipamento = await Equipamento.findById(id, { nome: 1 })

    // localiza o participante pelo e-mail, simulando um usuário autenticado
    var participante = await Participante.findOne({ where: { email: EMAIL_PARTICIPANTE } })

    // cria a reserva (o status inicial PENDENTE é o valor padrão do modelo)
    const nova_reserva = {
        data_uso: req.body.data_uso,
        periodo: req.body.periodo,
        quantidade: Number(req.body.quantidade),
        equipamento_mongodb_id: equipamento._id.toString(),
        participante_id: participante.id,
        espaco_id: Number(req.body.espaco_id),
    }
    var reserva = await Reserva.create(nova_reserva)

    // redireciona para a tela de confirmação da reserva
    res.redirect('/reserva/confirmacao/' + reserva.id)
}

// função responsável pela tela de confirmação da reserva
exports.confirmacao = async function (req, res) {
    var id = req.params.id_reserva
    var reserva = await Reserva.findByPk(id)

    // métodos gerados automaticamente pelo Sequelize para os relacionamentos
    var participante = await reserva.getParticipante()
    var espaco = await reserva.getEspaco()
    var equipamento = await Equipamento.findById(reserva.equipamento_mongodb_id, { nome: 1 })

    const contexto = {
        titulo_pagina: "Reserva Realizada",
        participante: participante.nome,
        equipamento: equipamento.nome,
        espaco: espaco.nome,
        data_uso: reserva.data_uso.toLocaleDateString('pt-BR', { timeZone: 'UTC' }),
        periodo: reserva.periodo,
        quantidade: reserva.quantidade,
        status: reserva.status,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('confirmacaoReserva', contexto)
}

// função responsável pela tela de gerenciamento de reservas
exports.gerencia = async function (req, res) {
    // reservas da mais recente para a mais antiga (o id desempata reservas criadas no mesmo instante)
    var reservas = await Reserva.findAll({ order: [['criada_em', 'DESC'], ['id', 'DESC']] })

    var lista_reservas = []
    for (const reserva of reservas) {
        // métodos gerados pelos relacionamentos do Sequelize
        var participante = await reserva.getParticipante()
        var espaco = await reserva.getEspaco()
        // o equipamento é consultado no MongoDB a partir do identificador armazenado
        var equipamento = await Equipamento.findById(reserva.equipamento_mongodb_id, { nome: 1 })

        lista_reservas.push({
            id: reserva.id,
            criada_em: reserva.criada_em.toLocaleDateString('pt-BR'),
            participante: participante.nome,
            espaco: espaco.nome,
            equipamento: equipamento.nome,
            data_uso: reserva.data_uso.toLocaleDateString('pt-BR', { timeZone: 'UTC' }),
            periodo: reserva.periodo,
            quantidade: reserva.quantidade,
            status: reserva.status,
            atualizada_em: reserva.atualizada_em.toLocaleDateString('pt-BR'),
        })
    }

    // quantidade de reservas (todos os status) de cada espaço, incluindo espaços sem reservas
    var espacos = await Espaco.findAll()
    var reservas_por_espaco = []
    for (const espaco of espacos) {
        reservas_por_espaco.push({
            nome: espaco.nome,
            quantidade: await espaco.countReservas(),
        })
    }

    const contexto = {
        titulo_pagina: "Gerenciamento de Reservas",
        reservas: lista_reservas,
        reservas_por_espaco: reservas_por_espaco,
    }

    // renderiza o arquivo dentro da pasta view
    res.render('gerenciaReserva', contexto)
}

// função responsável por alterar o status de uma reserva (qualquer status pode ir para qualquer outro)
exports.altera_status = async function (req, res) {
    var id = req.params.id_reserva
    var novo_status = req.params.novo_status

    // só aceita os três status previstos para a aplicação
    if (['PENDENTE', 'CONFIRMADA', 'CANCELADA'].includes(novo_status)) {
        await Reserva.update(
            { status: novo_status },
            { where: { id: id } },
        )
    }

    // redireciona para a tela de gerenciamento
    res.redirect('/reserva/gerencia')
}
