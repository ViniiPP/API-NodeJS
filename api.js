import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

const users = [
  { name: "Vinicius", company: "Apple" },
  { name: "John", company: "Google" },
  { name: "Alice", company: "Microsoft" }
];

app.listen(PORT, () =>
  console.log(`Rodando na porta ${PORT}`)
);

// GETs ------------------------

// listar tudo
app.get('/', (req, res) => {
  res.json(users);
});

// listar só empresas
app.get('/empresas', (req, res) => {
  const empresas = users
    .filter(user => user.company)
    .map(user => user.company);

  res.json(empresas);
});

// listar só usuários
app.get('/usuarios', (req, res) => {
  const usuarios = users.map(user => user.name);
  res.json(usuarios);
});

// buscar usuário específico
app.get('/usuarios/:name', (req, res) => {
  const user = users.find(
    user => user.name.toLowerCase() === req.params.name.toLowerCase()
  );

  if (!user) {
    return res.status(404).json({
      message: "Usuário não encontrado"
    });
  }

  res.json(user);
});

// buscar empresa específica
app.get('/empresas/:company', (req, res) => {
  const company = users.find(
    user =>
      user.company &&
      user.company.toLowerCase() === req.params.company.toLowerCase()
  );

  if (!company) {
    return res.status(404).json({
      message: "Empresa não encontrada"
    });
  }

  res.json(company);
});

// POSTs ------------------------

// cadastrar usuário completo
app.post('/usuarios', (req, res) => {
  const { name, company } = req.body;

  if (!name || !company) {
    return res.status(400).json({
      message: "Nome e empresa são obrigatórios"
    });
  }

  users.push({ name, company });

  res.status(201).json({
    message: "Usuário cadastrado com sucesso",
    data: { name, company }
  });
});

// cadastrar empresa em usuário existente
app.post('/empresa/:name', (req, res) => {
  const { company } = req.body;

  const user = users.find(
    user => user.name.toLowerCase() === req.params.name.toLowerCase()
  );

  if (!user) {
    return res.status(404).json({
      message: "Usuário não encontrado"
    });
  }

  user.company = company;

  res.status(201).json({
    message: "Empresa cadastrada com sucesso",
    data: user
  });
});

// PUTs ------------------------

// atualizar nome de usuário
app.put('/usuarios/:name', (req, res) => {
  const { name } = req.body;

  const user = users.find(
    user => user.name.toLowerCase() === req.params.name.toLowerCase()
  );

  if (!user) {
    return res.status(404).json({
      message: "Usuário não encontrado"
    });
  }

  user.name = name;

  res.status(200).json({
    message: "Nome atualizado com sucesso",
    data: user
  });
});

// atualizar empresa
app.put('/empresas/:company', (req, res) => {
  const { company } = req.body;

  const user = users.find(
    user =>
      user.company &&
      user.company.toLowerCase() === req.params.company.toLowerCase()
  );

  if (!user) {
    return res.status(404).json({
      message: "Empresa não encontrada"
    });
  }

  user.company = company;

  res.status(200).json({
    message: "Empresa atualizada com sucesso",
    data: user
  });
});

// DELETEs ------------------------

// deletar usuário
app.delete('/usuarios/:name', (req, res) => {
  const index = users.findIndex(
    user => user.name.toLowerCase() === req.params.name.toLowerCase()
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Usuário não encontrado"
    });
  }

  const deleted = users.splice(index, 1);

  res.status(200).json({
    message: "Usuário deletado com sucesso",
    deleted
  });
});

// deletar só empresa
app.delete('/empresas/:company', (req, res) => {
  const user = users.find(
    user =>
      user.company &&
      user.company.toLowerCase() === req.params.company.toLowerCase()
  );

  if (!user) {
    return res.status(404).json({
      message: "Empresa não encontrada"
    });
  }

  user.company = null;

  res.status(200).json({
    message: "Empresa deletada com sucesso",
    user
  });
});