const { Server } = require('socket.io');

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || '*',
      methods: ['GET', 'POST']
    }
  });

  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id);
    socket.on('join', (room) => socket.join(room));
    socket.on('notify', ({ room, notification }) => {
      io.to(room).emit('notification', notification);
    });
  });

  return io;
};

const getIo = () => io;

module.exports = { initSocket, getIo };
