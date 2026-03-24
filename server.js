const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 10000;

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, '/')));

// Enviar index.html para cualquier ruta (SPA pattern)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`🚀 Servidor Antigravity corriendo en el puerto ${port}`);
});
