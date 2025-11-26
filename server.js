
const express = require('express');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const auth = require('./middlewares/auth');
const recipeRoutes = require('./routes/recipes');

const app = express();
app.use(express.json());

app.use('/api/recipes', recipeRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on', PORT));
