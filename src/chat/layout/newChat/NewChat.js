import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { faList, faEdit } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./NewChat.scss";
import { INITIALSESSION } from "../../../slices/chatSessions";

const NewChat = ({ handleSideBar }) => {
  const dispatch = useDispatch();
  const chatSession = useSelector((state) => state.chatSessions.selectSession);
  const maxLength = 25;
  const truncatedTitle = chatSession?.name.length > maxLength ? chatSession?.name.substring(0, maxLength) + '...' : chatSession?.name;

  const creatNewChat = () => {
    dispatch(INITIALSESSION(null));
  };

  return (
    <div className="newChat">
      <FontAwesomeIcon
        icon={faList}
        id="chatList"
        alt="chatList"
        onClick={handleSideBar}
        className="chatList"
      />
      <span>{!chatSession ? "New Chat" : truncatedTitle}</span>
      <FontAwesomeIcon
        icon={faEdit}
        id="chatCreate"
        alt="chatCreate"
        className="chatCreate"
        onClick={creatNewChat}
      />
    </div>
  );
};

export default NewChat;
