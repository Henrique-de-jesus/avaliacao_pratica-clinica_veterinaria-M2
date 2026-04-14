const tutoresService = require('../services/tutores.services');

// GET /tutores — Lista todos os tutores
  const listarTutores = async (req, res) => {
  try {
    const tutores = await tutoresService.listarTodosTutores();
    res.status(200).json({ total: tutores.length, tutores });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro interno ao listar tutores.' });
  }
};

// GET /tutores/:id — Busca tutor por ID
  const buscarTutorPorId = async (req, res) => {
  try {
    // Extrai o parâmetro da URL — essa é a responsabilidade do Controller
    const { id } = req.params;
    const tutor = await tutoresService.buscarTutorPorId(id);

    // Se o Service retornou null, o tutor não existe
    if (!tutor) {
      return res
        .status(404)
        .json({ erro: `Tutor ${id} não encontrado.` });
    }

    res.status(200).json({ tutor });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro interno ao buscar tutor.' });
  }
};

// POST /tutores — Cadastra novo tutor
  const criarTutor = async (req, res) => {
  try {
    // Extrai os dados do corpo da requisição
    const { nome, email, telefone } = req.body;
    const novoTutor = await tutoresService.cadastrarTutor({ nome, email, telefone });

    // 201 = Created — status correto para criação bem-sucedida
    res.status(201).json({
      mensagem: 'Tutor cadastrado com sucesso!',
      tutor: novoTutor,
    });
  } catch (erro) {
    // Se o Service lançou um erro de validação, retornamos 400
    res.status(400).json({ erro: erro.message });
  }
};
// PUT /tutores/:id — Atualiza tutor existente
  const atualizarTutor = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email, telefone } = req.body;
    const tutorAtualizado = await tutoresService.atualizarTutor(id, { nome, email, telefone });
  // 200 = OK — status correto para atualização bem-sucedida
    res.status(200).json({
      mensagem: 'Tutor atualizado com sucesso!',
      tutor: tutorAtualizado,
    });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};
// DELETE /tutores/:id — Exclui tutor
  const excluirTutor = async (req, res) => {
  try {
    // Extrai o ID do tutor a ser excluído
    // Usa o parametro da URL, que é responsabilidade do Controller
    const { id } = req.params;
    await tutoresService.excluirTutor(id);
    res.status(200).json({ mensagem: 'Tutor excluído com sucesso!' });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

module.exports = { listarTutores, buscarTutorPorId, criarTutor, atualizarTutor, excluirTutor };