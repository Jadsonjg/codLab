import express from "express";

let tarefas = [];

app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

app.get('/tarefas/:id', (req, res) => {
  const tarefa = tarefas.find(t => t.id === req.params.id);
  if (!tarefa) return res.status(404).json({ erro: 'Tarefa não encontrada' });
  res.json(tarefa);
});

app.post('/tarefas', (req, res) => {
  const tarefa = req.body;
  tarefas.push(tarefa);
  res.status(201).json(tarefa);
});

app.put('/tarefas/:id', (req, res) => {
  const index = tarefas.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ erro: 'Tarefa não encontrada' });
  tarefas[index] = { ...tarefas[index], ...req.body };
  res.json(tarefas[index]);
});

app.patch('/tarefas/:id/concluir', (req, res) => {
  const tarefa = tarefas.find(t => t.id === req.params.id);
  if (!tarefa) return res.status(404).json({ erro: 'Tarefa não encontrada' });
  tarefa.concluida = true;
  res.json(tarefa);
});

app.delete('/tarefas/:id', (req, res) => {
  const index = tarefas.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ erro: 'Tarefa não encontrada' });
  tarefas.splice(index, 1);
  res.status(204).send();
});