const animaisService = require('../services/animais.services');

// GET /animais — Lista todos os animais
const listarAnimais = async (req, res) => {
  try {
    const animais = await animaisService.listarTodosAnimais();
    res.status(200).json({ total: animais.length, animais });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro interno ao listar animais.' });
  }
};

// GET /animais/:id — Busca animal por ID
const buscarAnimalPorId = async (req, res) => {
  try {
    // Extrai o parâmetro da URL — essa é a responsabilidade do Controller
    const { id } = req.params;
    const animal = await animaisService.buscarAnimalPorId(id);

    // Se o Service retornou null, o animal não existe
    if (!animal) {
      return res
        .status(404)
        .json({ erro: `Animal ${id} não encontrado.` });
    }

    res.status(200).json({ animal });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro interno ao buscar animal.' });
  }
};

// POST /animais — Cadastra novo animal
const criarAnimal = async (req, res) => {
  try {
    // Extrai os dados do corpo da requisição
    const { nome, especie, data_nascimento, tutor_id } = req.body;
    const novoAnimal = await animaisService.cadastrarAnimal({ nome, especie, data_nascimento, tutor_id });

    // 201 = Created — status correto para criação bem-sucedida
    res.status(201).json({
      mensagem: 'Animal cadastrado com sucesso!',
      animal: novoAnimal,
    });
  } catch (erro) {
    // Se o Service lançou um erro de validação, retornamos 400
    res.status(400).json({ erro: erro.message });
  }
};

// PUT /animais/:id — Atualiza animal existente
const atualizarAnimal = async (req, res) => {
  try {
    // Extrai o ID do animal a ser atualizado
    const { id } = req.params;
    const { nome, especie, data_nascimento, tutor_id } = req.body;
    const animalAtualizado = await animaisService.atualizarAnimal(id, { nome, especie, data_nascimento, tutor_id });  

    res.status(200).json({
      mensagem: 'Animal atualizado com sucesso!',
      animal: animalAtualizado,
    });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};
// DELETE /animais/:id — Exclui animal
const excluirAnimal = async (req, res) => {
  try {
    // Extrai o ID do animal a ser excluído
    const { id } = req.params;
    await animaisService.excluirAnimal(id);
    res.status(200).json({ mensagem: 'Animal excluído com sucesso!' });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

module.exports = { listarAnimais, buscarAnimalPorId, criarAnimal, atualizarAnimal, excluirAnimal };