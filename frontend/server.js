const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Servir archivos estáticos desde la carpeta public
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta de salud del servicio
app.get('/health', (req, res) => {
    res.json({ status: 'OK', service: 'Frontend', developer: 'Sujey Calderón Martínez' });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log('='.repeat(50));
    console.log('Frontend corriendo en http://0.0.0.0:' + PORT);
    console.log('Desarrollado por: Sujey Calderón Martínez');
    console.log('='.repeat(50));
});