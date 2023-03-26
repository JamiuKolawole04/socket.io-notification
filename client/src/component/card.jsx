import { useState } from "react";

import heart from "../asset/img/heart.svg";
import share from "../asset/img/share.svg";
import info from "../asset/img/info.svg";
import comment from "../asset/img/comment.svg";
import heartFilled from "../asset/img/heartFilled.svg";

export const Card = ({
  fullname,
  userImg,
  postImg,
  socket,
  user,
  username,
}) => {
  const [liked, setLiked] = useState(false);

  // useEffect(() => {
  //   const handleNotification = (type) => {
  //     type === 1 && setLiked(true);
  //     socket.emit("sendText", {
  //       senderName: user, // created from login
  //       receiverName: username, // original profile
  //       text: "hello this is chat message",
  //       type,
  //     });
  //   };

  //   handleNotification();
  // }, [socket, user, username]);

  const handleNotification = (type) => {
    type === 1 && setLiked(true);
    socket.emit("sendText", {
      senderName: user, // created from login
      receiverName: username, // original profile
      text: "hello this is chat message",
      type,
    });
    socket.emit("sendNotification", {
      senderName: user, // created from login
      receiverName: username, // original profiles
      text: "hello this is chat message",
      type,
    });

    socket.emit("clearNotification", {
      senderName: null,
      receiverName: null,
    });
    socket.emit("driverLastLocation", {
      latitude: 1.246786,
      longitude: 9.65432,
    });

    socket.emit("sendChatMessage", {
      senderId: 1.246786,
      receiverEmail: "user@gmail.com",
      userMessage: "another message sent now now",
    });

    socket.emit("sendMessage", { message: "ok", sender: user });
  };

  // setInterval(() => {
  //   socket.emit("sendText", {
  //     // senderName: "user", // created from login
  //     // receiverName: "username", // original profile
  //     // text: "hello this is chat message",
  //   });
  // }, 10000);

  return (
    <div className="card">
      <div className="info">
        <img src={userImg} alt="" className="user__img" />
        <span>{fullname}</span>
      </div>

      <img src={postImg} alt="" className="post__img" />
      <div className="interaction">
        {liked ? (
          <img src={heartFilled} alt="" className="card__icon" />
        ) : (
          <img
            src={heart}
            alt=""
            className="card__icon"
            onClick={() => handleNotification(1)}
          />
        )}
        <img
          src={comment}
          alt=""
          className="card__icon"
          onClick={() => handleNotification(2)}
        />
        <img
          src={share}
          alt=""
          className="card__icon"
          onClick={() => handleNotification(3)}
        />
        <img src={info} alt="" className="card__icon card-info__icon" />
      </div>
    </div>
  );
};
