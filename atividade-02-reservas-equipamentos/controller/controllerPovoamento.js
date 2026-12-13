// importação dos modelos de dados
const Equipamento = require('../model/modelosNaoRelacionais.js');
const { Participante, Espaco, Reserva } = require('../model/modelosRelacionais.js');

// função responsável pelo povoamento dos bancos de dados (executada uma vez, com os bancos vazios)
exports.povoamento = async function (req, res) {
    // 3 participantes (banco relacional)
    const ana = await Participante.create({ nome: 'Ana Martins', email: 'ana.martins@email.com', telefone: '(31) 99999-0001' })
    const bruno = await Participante.create({ nome: 'Bruno Silva', email: 'bruno.silva@email.com', telefone: '(31) 99999-0002' })
    const carla = await Participante.create({ nome: 'Carla Souza', email: 'carla.souza@email.com' })

    // 3 espaços (banco relacional)
    const auditorio = await Espaco.create({ nome: 'Auditório', localizacao: 'Térreo', capacidade_pessoas: 120 })
    const laboratorio = await Espaco.create({ nome: 'Laboratório', localizacao: 'Bloco B - 1º andar', capacidade_pessoas: 30 })
    const sala = await Espaco.create({ nome: 'Sala de Reuniões', localizacao: 'Bloco A - 2º andar', capacidade_pessoas: 12 })

    // 10 equipamentos (banco não relacional), com quantidades 0, entre 1 e 2 e maiores ou iguais a 3
    const dados_equipamentos = [
        { nome: 'Caixa de Som Portátil', categoria: 'AUDIO', quantidade_disponivel: 0, detalhes: { potencia: '100 W', bateria: '8 horas' } },
        { nome: 'Mesa de Som', categoria: 'AUDIO', quantidade_disponivel: 3, detalhes: { canais: 12, conexao: 'USB' } },
        { nome: 'Microfone sem Fio', categoria: 'AUDIO', quantidade_disponivel: 2, detalhes: { alcance: '50 metros', frequencia: 'UHF' } },
        { nome: 'Câmera de Vídeo', categoria: 'VIDEO', quantidade_disponivel: 4, detalhes: { resolucao: '4K', armazenamento: 'Cartão SD' } },
        { nome: 'Projetor Multimídia', categoria: 'VIDEO', quantidade_disponivel: 5, detalhes: { lumens: 3500, resolucao: 'Full HD', saidas: 'HDMI e VGA' } },
        { nome: 'Tela de Projeção', categoria: 'VIDEO', quantidade_disponivel: 1, detalhes: { tamanho: '120 polegadas', instalacao: 'Tripé' } },
        { nome: 'Computador Desktop', categoria: 'INFORMATICA', quantidade_disponivel: 3, detalhes: { processador: 'Intel Core i5', memoria: '16 GB', armazenamento: 'SSD 512 GB' } },
        { nome: 'Monitor', categoria: 'INFORMATICA', quantidade_disponivel: 6, detalhes: { tela: '24 polegadas', conexao: 'HDMI' } },
        { nome: 'Notebook', categoria: 'INFORMATICA', quantidade_disponivel: 1, detalhes: { processador: 'Intel Core i7', memoria: '16 GB' } },
        { nome: 'Teclado sem Fio', categoria: 'INFORMATICA', quantidade_disponivel: 0, detalhes: { layout: 'ABNT2', conexao: 'Bluetooth' } },
    ]

    // guarda os equipamentos criados para utilizar seus identificadores nas reservas
    const equipamentos = {}
    for (const dados of dados_equipamentos) {
        equipamentos[dados.nome] = await Equipamento.create(dados)
    }

    // 3 reservas, uma em cada espaço, com os três status
    await Reserva.create({
        data_uso: '2026-12-10', periodo: 'MANHA', quantidade: 1, status: 'PENDENTE',
        equipamento_mongodb_id: equipamentos['Microfone sem Fio']._id.toString(),
        participante_id: ana.id, espaco_id: auditorio.id,
    })
    await Reserva.create({
        data_uso: '2026-12-11', periodo: 'TARDE', quantidade: 1, status: 'CONFIRMADA',
        equipamento_mongodb_id: equipamentos['Mesa de Som']._id.toString(),
        participante_id: bruno.id, espaco_id: sala.id,
    })
    await Reserva.create({
        data_uso: '2026-12-12', periodo: 'NOITE', quantidade: 1, status: 'CANCELADA',
        equipamento_mongodb_id: equipamentos['Projetor Multimídia']._id.toString(),
        participante_id: carla.id, espaco_id: laboratorio.id,
    })

    // redireciona para a página principal
    res.redirect('/');
}
