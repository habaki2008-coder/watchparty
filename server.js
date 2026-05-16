const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(express.static(path.join(__dirname, 'public')));

// Room state: { url, playing, currentTime, host, users }
const rooms = {};

function getRoom(code) {
  if (!rooms[code]) {
    rooms[code] = {
      url: '',
      playing: false,
      currentTime: 0,
      host: null,
      users: {},
      messages: []
    };
  }
  return rooms[code];
}

io.on('connection', (socket) => {
  let currentRoom = null;
  let currentUser = null;

  socket.on('join-room', ({ roomCode, username }) => {
    currentRoom = roomCode;
    currentUser = username;

    socket.join(roomCode);
    const room = getRoom(roomCode);

    if (!room.host) room.host = socket.id;
    room.users[socket.id] = username;

    socket.emit('room-state', {
      url: room.url,
      playing: room.playing,
      currentTime: room.currentTime,
      isHost: room.host === socket.id,
      messages: room.messages,
      users: Object.values(room.users)
    });

    io.to(roomCode).emit('user-list', Object.values(room.users));
    io.to(roomCode).emit('chat-message', {
      system: true,
      text: `${username} se unió a la sala`,
      time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    });
  });

  socket.on('load-url', ({ url }) => {
    if (!currentRoom) return;
    const room = getRoom(currentRoom);
    room.url = url;
    room.currentTime = 0;
    room.playing = false;
    io.to(currentRoom).emit('load-url', { url });
  });

  socket.on('play', ({ currentTime }) => {
    if (!currentRoom) return;
    const room = getRoom(currentRoom);
    room.playing = true;
    room.currentTime = currentTime;
    socket.to(currentRoom).emit('play', { currentTime });
  });

  socket.on('pause', ({ currentTime }) => {
    if (!currentRoom) return;
    const room = getRoom(currentRoom);
    room.playing = false;
    room.currentTime = currentTime;
    socket.to(currentRoom).emit('pause', { currentTime });
  });

  socket.on('seek', ({ currentTime }) => {
    if (!currentRoom) return;
    const room = getRoom(currentRoom);
    room.currentTime = currentTime;
    socket.to(currentRoom).emit('seek', { currentTime });
  });

  socket.on('chat-message', ({ text }) => {
    if (!currentRoom || !text.trim()) return;
    const room = getRoom(currentRoom);
    const msg = {
      username: currentUser,
      text: text.trim(),
      time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    };
    room.messages.push(msg);
    if (room.messages.length > 200) room.messages.shift();
    io.to(currentRoom).emit('chat-message', msg);
  });

  socket.on('disconnect', () => {
    if (!currentRoom) return;
    const room = rooms[currentRoom];
    if (!room) return;

    delete room.users[socket.id];
    if (room.host === socket.id) {
      const remaining = Object.keys(room.users);
      room.host = remaining[0] || null;
      if (room.host) io.to(room.host).emit('you-are-host');
    }

    io.to(currentRoom).emit('user-list', Object.values(room.users));
    io.to(currentRoom).emit('chat-message', {
      system: true,
      text: `${currentUser} salió de la sala`,
      time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
    });

    if (Object.keys(room.users).length === 0) {
      delete rooms[currentRoom];
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🎬 WatchParty corriendo en http://localhost:${PORT}`);
});
