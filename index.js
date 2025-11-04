const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const port = 3000; 

const produtos = [
  { id: 1, nome: 'Smartphone Motorola G85', marca: 'Motorola', preco: 1800.00, quantidade: 50 },
  { id: 2, nome: 'TV Lg 42 polegadas', marca: 'LG', preco: 1499.99, quantidade: 12 }
];

app.get('/', (req, res) => {
  res.redirect('/produtos');
});


app.get('/produtos', (req, res) => {
  res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isNaN(id)) {
    const prod = produtos.find(p => p.id === id);
    if (prod) {
      res.json(prod);
    } else {
      res.status(404).json({ error: 'Produto não encontrado' });
    }
  } else {
    res.status(400).json({ error: 'ID inválido' });
  }
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});
