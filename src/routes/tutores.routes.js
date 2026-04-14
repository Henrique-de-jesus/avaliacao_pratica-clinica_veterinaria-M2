const express = require('express');
const router = express.Router();
const tutoresController = require('../controllers/tutores.controllers');

router.get('/', tutoresController.listarTutores);
router.get('/:id', tutoresController.buscarTutorPorId);
router.post('/', tutoresController.criarTutor);
router.put('/:id', tutoresController.atualizarTutor);
router.delete('/:id', tutoresController.excluirTutor);

module.exports = router;