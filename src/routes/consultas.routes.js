const express = require('express');
const router = express.Router();
const consultasControllers = require('../controllers/consultas.controllers');

router.get('/', consultasControllers.listarConsultas);
router.get('/:id', consultasControllers.buscarConsultaPorId);
router.post('/', consultasControllers.criarConsulta);
router.put('/:id', consultasControllers.atualizarConsulta);
router.delete('/:id', consultasControllers.excluirConsulta);

module.exports = router;