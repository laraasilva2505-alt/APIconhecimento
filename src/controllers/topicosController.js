const model = require('../models/topicosModel');

exports.getAll = async (req, res) => {
  const result = await model.getAll();
  res.json(result.rows);
};

exports.getById = async (req, res) => {
  const result = await model.getById(req.params.id);
  res.json(result.rows);
};

exports.create = async (req, res) => {
  await model.create(req.body);
  res.send('Criado com sucesso');
};

exports.update = async (req, res) => {
  await model.update(req.params.id, req.body);
  res.send('Atualizado');
};

exports.delete = async (req, res) => {
  await model.delete(req.params.id);
  res.send('Deletado');
};