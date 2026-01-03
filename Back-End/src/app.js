const express = require('express');
const bodyParser = require('body-parser');
const pessoaRoutes = require('./routes/pessoaRoutes');
const cors = require('cors');

const app = express();

app.use(cors());

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

app.use(pessoaRoutes);

module.exports = app;