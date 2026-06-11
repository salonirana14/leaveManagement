let io;

exports.initSocket = (server) => {
  const { Server } = require("socket.io");
  io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);
  });
};

exports.getIO = () => {
  if (!io) throw new Error("Socket not initialized");
  return io;
};