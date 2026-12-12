const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>¡Hola Mundo desde Docker!</h1>');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Servidor corriendo en el puerto ' + PORT);
});