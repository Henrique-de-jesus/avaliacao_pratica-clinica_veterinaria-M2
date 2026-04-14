const consultaService = require('../services/animais.services');

// GET /consultas — Lista todas as consultas
const listarConsultas = async (req, res) => {
  try {
    const consultas = await consultaService.listarTodasConsultas();
    res.status(200).json({ total: consultas.length, consultas });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro interno ao listar consultas.' });
  }
};

// GET /consultas/:id — Busca consulta por ID
const buscarConsultaPorId = async (req, res) => {
  try {
    // Extrai o parâmetro da URL — essa é a responsabilidade do Controller
    const { id } = req.params;
    const consulta = await consultaService.buscarConsultaPorId(id);

    // Se o Service retornou null, a consulta não existe
    if (!consulta) {
      return res
        .status(404)
        .json({ erro: `Consulta ${id} não encontrada.` });
    }

    res.status(200).json({ consulta });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro interno ao buscar consulta.' });
  }
};

// POST /consultas — Cadastra nova consulta
const criarConsulta = async (req, res) => {
  try {
    // Extrai os dados do corpo da requisição
    const { animal_id, data_consulta, motivo, diagnostico, veterinario_id } = req.body;
    const novaConsulta = await consultaService.cadastrarConsulta({ animal_id, data_consulta, motivo, diagnostico, veterinario_id });

    // 201 = Created — status correto para criação bem-sucedida
    res.status(201).json({
      mensagem: 'Consulta cadastrada com sucesso!',
      consulta: novaConsulta,
    });
  } catch (erro) {
    // Se o Service lançou um erro de validação, retornamos 400
    res.status(400).json({ erro: erro.message });
  }
};

// PUT /consultas/:id — Atualiza consulta existente
const atualizarConsulta = async (req, res) => {
  try {
    // Extrai o ID da consulta a ser atualizada
    const { id } = req.params;
    const { animal_id, data_consulta, motivo, diagnostico, veterinario_id } = req.body;
    const consultaAtualizada = await consultaService.atualizarConsulta(id, { animal_id, data_consulta, motivo, diagnostico, veterinario_id });

    res.status(200).json({
      mensagem: 'Animal atualizado com sucesso!',
      animal: animalAtualizado,
    });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};
// DELETE /consultas/:id — Exclui consulta
const excluirConsulta = async (req, res) => {
  try {
    // Extrai o ID da consulta a ser excluída
    const { id } = req.params;
    await consultaService.excluirConsulta(id);
    res.status(200).json({ mensagem: 'Consulta excluída com sucesso!' });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

module.exports = { listarConsultas, buscarConsultaPorId, criarConsulta, atualizarConsulta, excluirConsulta };