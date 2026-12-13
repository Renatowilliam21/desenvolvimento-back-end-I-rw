# Atividade 2: Reservas de Equipamentos do Centro de Atividades

Avaliação Prática 02 da disciplina Desenvolvimento Back-end I (Pós-graduação em Desenvolvimento Fullstack, IF Sudeste MG).

Aplicação web fullstack com Node.js, Express, Handlebars e Bootstrap 5.3 (instalação offline), usando dois bancos de dados:

- **Relacional (MySQL, via Sequelize):** Participante, Espaço e Reserva.
- **Não relacional (MongoDB, via Mongoose):** Equipamento.

## Pré-requisitos

- MySQL em execução, com a base `reservas_equipamentos`, usuário `fullstack` e senha `senha_fullstack`.
- MongoDB em execução em `localhost:27017` (a base `reservas_equipamentos` é criada automaticamente).

## Executar

```
npm install
npm start
```

Acesse http://localhost:3000 e use o item **Povoamento inicial** do menu uma única vez, com os bancos vazios.

## Rotas

| Método | Rota | Funcionalidade |
|---|---|---|
| GET / POST | `/` | Tela principal (6 equipamentos por nome) e pesquisa pelo índice de texto |
| GET | `/povoamento` | Povoamento dos bancos de dados |
| GET | `/equipamento/consulta/:id` | Detalhes do equipamento |
| GET / POST | `/equipamento/altera/:id` | Alteração da quantidade disponível |
| GET | `/equipamento/dashboard` | Dashboard de equipamentos |
| GET / POST | `/reserva/cria/:id_equipamento` | Realização de reserva |
| GET | `/reserva/confirmacao/:id_reserva` | Confirmação da reserva |
| GET | `/reserva/gerencia` | Gerenciamento de reservas e reservas por espaço |
| GET | `/reserva/status/:id_reserva/:novo_status` | Alteração do status da reserva |

## Estrutura

- `model/serverRelacional.js` e `model/serverNaoRelacional.js`: conexões com cada banco.
- `model/modelosRelacionais.js` e `model/modelosNaoRelacionais.js`: modelos Sequelize e Mongoose.
- `controller/`, `routes/` e `views/`: organizados por modelo (index, povoamento, equipamento e reserva).
- `public/`: Bootstrap offline.

O participante que simula o usuário autenticado é localizado pelo e-mail `ana.martins@email.com`, cadastrado no povoamento.
