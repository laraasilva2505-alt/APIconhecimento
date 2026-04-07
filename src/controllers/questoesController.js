const model = require('../models/questoesModel');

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
  res.send('Criado');
};

exports.update = async (req, res) => {
  await model.update(req.params.id, req.body);
  res.send('Atualizado');
};

exports.delete = async (req, res) => {
  await model.delete(req.params.id);
  res.send('Deletado');
};

// SELECT 1
exports.getByTopico = async (req, res) => {
  const result = await model.getByTopico(req.params.topid);
  res.json(result.rows);
};

// SELECT 2
exports.search = async (req, res) => {
  const result = await model.searchByEnunciado(req.query.q);
  res.json(result.rows);
};

// VIEW
exports.getView = async (req, res) => {
  const result = await model.getView();
  res.json(result.rows);
};