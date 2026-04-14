const express = require('express');
const router = express.Router();
const animaisController = require('../controllers/animais.controllers');

router.get('/', animaisController.listarAnimais);
router.get('/:id', animaisController.buscarAnimalPorId);
router.post('/', animaisController.criarAnimal);
router.put('/:id', animaisController.atualizarAnimal);
router.delete('/:id', animaisController.excluirAnimal);

module.exports = router;