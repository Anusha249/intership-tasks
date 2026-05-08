const express = require('express');

const app = express();

const taskRoutes = require('./routes/taskRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('MVC Task API');
});

app.use('/', taskRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});