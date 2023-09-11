import http from 'http';
import app from './app.js';

const port = '3000';
app.set('port', port);

const server = http.createServer(app);

server.on('listening', () => {
  const address = server.address();
  const bind = typeof address === 'string' ? 'pipe ' + address : 'port ' + port;
  console.log('Listening on ' + bind);
});

server.listen(port);
