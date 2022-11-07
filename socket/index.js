import { Server } from "socket.io";

const io = new Server({
  cors: {
    // origin: "http://localhost:3000",
    origin: "*",
  },
});

let onlineUsers = [];

const addNewUser = (username, socketId) => {
  !onlineUsers.some((user) => user.username === username) &&
    onlineUsers.push({ username, socketId });
};

const removeUser = (socketId) => {
  onlineUsers = onlineUsers.filter((user) => user.socketId !== socketId);
};

const getUser = (username) => {
  return onlineUsers?.find((user) => user.username === username);
};

// SERVER
// send event to client
// use io
io.on("connection", (socket) => {
  console.log("someone has connected");

  io.emit("firstEvent", "Hello this is test!");
  // io.emit("getText", {
  //   // senderName,
  //   // receiverName,
  //   text: "another one",
  //   randomText: Math.floor(Math.random() * 20),
  // });

  // take event from client
  // uses socket.on
  socket.on("newUser", (username) => {
    addNewUser(username, socket.id);
    console.log(username);
  });
  socket.on("sendNotification", ({ senderName, receiverName, type }) => {
    const receiver = getUser(receiverName);
    console.log(receiver);
    io.to(receiver?.socketId).emit("getNotification", {
      senderName,
      receiverName,
      type,
    });
  });

  // let random = Math.floor(Math.random() * 20);

  socket.on("sendText", ({ senderName, receiverName, text }) => {
    const receiver = getUser(receiverName);
    io.to(receiver?.socketId).emit("getText", {
      senderName,
      receiverName,
      text,
    });

    // emit to a single user
    // io.to(receiver?.socketId).emit("getText", {
    //   senderName,
    //   receiverName,
    //   text,
    //   randomText: Math.floor(Math.random() * 20),
    // });

    io.emit("getText", {
      senderName,
      receiverName,
      text,
      randomText: Math.floor(Math.random() * 20),
    });
  });

  socket.on("disconnect", () => {
    removeUser(socket.id);
    console.log("someone has left");
  });
});

io.listen(5000);

// CLIENT

// send event to server
// use socket.emit

// take event from server
// use socket.on
