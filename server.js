const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js');
const noteRoutes = require('./routes/noteRoutes.js');
const { errorHandler } = require('./middleware/errorHandler.js');

dotenv.config();

connectDB();

const app = express();
app.use(express.json());

app.use('/', (req, res) => {
    res.json({ message: 'Welcome to Notes API' });
});

app.use('/api/notes', noteRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});