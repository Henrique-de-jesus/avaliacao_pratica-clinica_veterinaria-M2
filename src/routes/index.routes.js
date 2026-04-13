const express = require('express');
const router = express.Router();
const tutoresRoutes = require('./tutores.routes');
const animaisRoutes = require('./animais.routes');

router.get('/', (req, res) => {
  res.json({ sistema: 'Clínica Veterinária', status: 'Online' });
});

router.use('/tutores', tutoresRoutes);
router.use('/animais', animaisRoutes);

// 3. Rota 404 (A última linha deste arquivo)
router.use((req, res) => {
  res
    .status(404)
    .json({ erro: 'Rota não encontrada na Clínica Veterinária.' });
});

module.exports = router;