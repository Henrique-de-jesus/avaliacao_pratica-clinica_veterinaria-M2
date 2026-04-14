const express = require('express');
const router = express.Router();
const consultasControllers = require('../controllers/consultas.controllers');

router.get('/', consultasControllers.listarConsultas);
router.get('/:id', consultasControllers.buscarConsultaPorId);
router.post('/', consultasControllers.cadastrarConsulta);
router.put('/:id', consultasControllers.atualizarConsulta);
router.delete('/:id', consultasController.excluirConsulta);

module.exports = router;