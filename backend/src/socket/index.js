const { Server } = require('socket.io');
const logger = require('../utils/logger');
const { getAllowedOrigins } = require('../config/cors');

const attachSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: getAllowedOrigins(), methods: ['GET', 'POST'] },
  });

  io.on('connection', (socket) => {
    logger.info(`Client connected: ${socket.id}`);

    socket.on('join_room', (room) => {
      socket.join(room);
      logger.info(`${socket.id} joined room: ${room}`);
    });

    socket.on('disconnect', () => {
      logger.info(`Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

module.exports = attachSocket;
