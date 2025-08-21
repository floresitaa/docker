const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Endpoint de salud
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'mi-microservicio'
    });
});

// Endpoint principal
app.get('/api/users', (req, res) => {
    res.json([
        { id: 1, name: 'Juan', email: 'juan@email.com' },
        { id: 2, name: 'María', email: 'maria@email.com' }
    ]);
});

app.post('/api/users', (req, res) => {
    const { name, email } = req.body;
    const newUser = {
        id: Date.now(),
        name,
        email
    };
    res.status(201).json(newUser);
});

app.listen(port, () => {
    console.log(`Microservicio corriendo en puerto ${port}`);
});