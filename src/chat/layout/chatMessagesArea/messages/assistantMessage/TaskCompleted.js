import React, { useState } from "react";
import { faThumbsUp, faThumbsDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import TextTypingComponent from "chat/components/TextTypingComponent";

import "./TaskCompleted.scss";

const TaskCompleted = ({ message }) => {
  const [thumbsUpClicked, setThumbsUpClicked] = useState(false);
  const [thumbsDownClicked, setThumbsDownClicked] = useState(false);

  const handleThumbsUpClick = () => {
    !thumbsDownClicked && setThumbsUpClicked(true);
  };

  const handleThumbsDownClick = () => {
    !thumbsUpClicked && setThumbsDownClicked(true);
  };

  return (
    <div className="completedContainer">
      <span style={{ marginTop: "5px" }}>
        <b style={{ fontSize: "18px" }}>{message.title}</b>
      </span>
      {message.content && (
        <TextTypingComponent
          className="messageTextContent"
          text={message.content}
          timeToComplete={message.new ? 10 : 0}
        />
      )}

      <div className="review-sec cursorPointer">
        <button
          className={`chatBtn ${thumbsUpClicked ? "clicked" : ""}`}
          onClick={handleThumbsUpClick}
        >
          <FontAwesomeIcon icon={faThumbsUp} className="voteIcon" />
        </button>
        <button
          className={`chatBtn ${thumbsDownClicked ? "clicked" : ""}`}
          onClick={handleThumbsDownClick}
        >
          <FontAwesomeIcon icon={faThumbsDown} className="voteIcon" />
        </button>
      </div>
    </div>
  );
};

export default TaskCompleted;
