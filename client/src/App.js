import { useState, Fragment, useEffect } from "react";
import { io } from "socket.io-client";

import { Card } from "./component/card";
import { Navbar } from "./component/navbar";
import { posts } from "./asset/data";

const App = () => {
  const [user, setUser] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // setSocket(io("https://fastrack-app.herokuapp.com"));
    setSocket(io("http://localhost:5000"));
    const socket = io("http://localhost:5000");
    console.log(
      socket.on("firstEvent", (msg) => {
        console.log(msg);
      })
    );
  }, []);

  useEffect(() => {
    socket?.emit("newUser", user);
    socket?.emit("newChatMessageUser", email, 1234567890);
  }, [socket, user, email]);

  return (
    <div className="container">
      {user ? (
        <Fragment>
          <Navbar socket={socket} />

          {posts.map(({ fullname, userImg, postImg, id, username }) => (
            <Card
              fullname={fullname}
              userImg={userImg}
              postImg={postImg}
              username={username}
              key={id}
              socket={socket}
              user={user}
            />
          ))}

          <span className="username">{user}</span>
        </Fragment>
      ) : (
        <div className="login">
          <input
            type="text"
            placeholder="username"
            value={userName}
            onChange={({ target }) => setUserName(target.value)}
          />
          <input
            type="email"
            placeholder="email"
            value={email}
            onChange={({ target }) => setEmail(target.value)}
          />
          <button onClick={() => setUser(userName)}>Login</button>
        </div>
      )}
    </div>
  );
};

export default App;
