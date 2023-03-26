import { useEffect, useState } from "react";

import img from "../asset/img/info.svg";
import mess from "../asset/img/message.svg";
import settings from "../asset/img/settings.svg";

export const Navbar = ({ socket }) => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    socket.on("getText", (data) => {
      // setNotifications([...notifications, data]);
      setNotifications((prev) => [...prev, data]);
    });

    socket.on("getNotification", (data) => {
      console.log(data);
    });

    // socket.on("clearNotification", (data) => {});

    socket.on("getChatMessage", (data) => {
      console.log(data);
    });
  }, [socket]);

  socket.on("getMessage", (data) => {});

  // setInterval(() => {
  //   socket.on("getText", (data) => {
  //     setNotifications((prev) => [...prev, data]);
  //   });

  //   console.log(notifications);
  // }, 10000);

  console.log(notifications);

  const displayNotification = ({ senderName, text }) => {
    // let action;
    // if (type === 1) {
    //   action = "like";
    // } else if (type === 2) {
    //   action = "commented";
    // } else {
    //   action = "shared";
    // }

    return <span className="notification">{`${senderName}: ${text}`}</span>;
  };

  const handleRead = () => {
    setNotifications([]);
    setOpen(false);
  };
  return (
    <nav className="navbar">
      <span className="logo">Dev App</span>
      <div className="icons">
        <div className="icon" onClick={() => setOpen(!open)}>
          <img src={img} className="icon__img" alt="" />
          {notifications.length > 0 && (
            <div className="counter">{notifications.length}</div>
          )}
        </div>

        <div className="icon" onClick={() => setOpen(!open)}>
          <img src={mess} className="icon__img" alt="" />
        </div>

        <div className="icon" onClick={() => setOpen(!open)}>
          <img src={settings} className="icon__img" alt="" />
        </div>
      </div>

      {open && (
        <div className="notifications">
          {notifications.map((n) => displayNotification(n))}
          <button className="nButton" onClick={handleRead}>
            Mark as read
          </button>
        </div>
      )}
    </nav>
  );
};
