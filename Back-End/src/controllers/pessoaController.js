const pool = require('../config/db');

//listar
exports.listar = async (req, res) => {
    try {
        const [rows] = await pool.query('select * from pessoas');
        res.send(rows);
    } catch (error) {
        res.status(500).send('Erro ao listar pessoas');
    }
};

//criar
exports.criar = async (req, res) => {
    try {
        const {nome, sobrenome} = req.body
        const query = 'insert into pessoas (nome, sobrenome) values (?, ?)';

        await pool.query(query, [nome,sobrenome]);
        res.send('Pessoal criada com sucesso');
    } catch (error) {
        res.status(500).send('Não foi possivel criar a pessoa');
    }
};

//atualizar
exports.atualizar = async (req, res) => {
    try {
        const {nome, sobrenome} = req.body;
        const {id} = req.params;
        const query = 'update pessoas set nome = ?, sobrenome = ? where id = ?'

        await pool.query(query, [nome, sobrenome, id]);
        res.send('dados atualizados com sucesso');
    } catch (error) {
        res.status(500).send('Erro ao atualizar os dados');
    }
};

//deletar
exports.deletar = async (req, res) => {
    try {
        const {id} = req.params;
        const query = 'delete from pessoas where id = ?';

        await pool.query(query, [id]);
        res.send('usuario deletado com sucesso');
    } catch (error) {
        res.send('nao foi possivel deletar');
    }
};
