const express = require('express');
const router = express.Router();
const pessoaController = require('../controllers/pessoaController');

router.get('/listar', pessoaController.listar);
router.post('/criar', pessoaController.criar);
router.put('/atualizar/:id', pessoaController.atualizar);
router.delete('/deletar/:id', pessoaController.deletar);

module.exports = router;