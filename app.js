const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<h1>¡Hola Mundo desde Docker!</h1>');
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Servidor corriendo en el puerto 3000');
});