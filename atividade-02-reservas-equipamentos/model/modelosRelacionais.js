const { DataTypes, Model } = require('sequelize');
const sequelize = require('./serverRelacional.js');

class Participante extends Model { }
Participante.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        email: { type: DataTypes.STRING, unique: true, allowNull: false },
        telefone: { type: DataTypes.STRING }, // opcional
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

class Espaco extends Model { }
Espaco.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        nome: { type: DataTypes.STRING, allowNull: false },
        localizacao: { type: DataTypes.STRING, allowNull: false },
        capacidade_pessoas: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

class Reserva extends Model { }
Reserva.init(
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
        data_uso: { type: DataTypes.DATE, allowNull: false },
        periodo: { type: DataTypes.STRING, allowNull: false }, // MANHA, TARDE ou NOITE
        quantidade: { type: DataTypes.INTEGER, allowNull: false },
        status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'PENDENTE' },
        // _id do equipamento no MongoDB, convertido para texto
        equipamento_mongodb_id: { type: DataTypes.STRING, allowNull: false },
    },
    {
        sequelize,
        freezeTableName: true,
        createdAt: 'criada_em',
        updatedAt: 'atualizada_em',
    },
);

// Relacionamento 1:N entre Participante e Reserva
Participante.hasMany(Reserva, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'participante_id',
        allowNull: false,
    },
});
Reserva.belongsTo(Participante, {
    foreignKey: {
        name: 'participante_id',
    },
});

// Relacionamento 1:N entre Espaco e Reserva
Espaco.hasMany(Reserva, {
    onDelete: 'CASCADE',
    onUpdate: 'RESTRICT',
    foreignKey: {
        name: 'espaco_id',
        allowNull: false,
    },
});
Reserva.belongsTo(Espaco, {
    foreignKey: {
        name: 'espaco_id',
    },
});

sequelize.sync({ alter: true }).then(() => { // alter: true, para aplicar alterações de código no BD
    console.log('Modelos relacionais sincronizados com o banco de dados.');
}).catch((error) => {
    console.error('Erro ao sincronizar modelos com o banco de dados: ', error);
});

module.exports = { Participante, Espaco, Reserva };
