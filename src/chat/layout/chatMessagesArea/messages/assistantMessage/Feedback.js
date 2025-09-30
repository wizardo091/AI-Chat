import React from "react";
import iconLogo from "assets/logo/icons/icon16.png";
import TextTypingComponent from "chat/components/TextTypingComponent";
// import messagingService from "chat/services/MessagingService";

import "./Feedback.scss";

const Feedback = ({ message }) => {
  const sendFeedback = (msg) => {
    // messagingService.sendMessageToCoworker("userInputWithfile", "", msg);
  };

  return (
    <div className="feedbackContainer">
      <label style={{ marginRight: "auto", fontSize: "small" }}>
        Feedback Needed
      </label>
      <TextTypingComponent
        className="messageTextContent"
        text={message.text}
        timeToComplete={10}
      />
      {message.options && (
        <div>
          {message.options.map((item, index) => {
            return (
              <button
                key={index}
                className="chatBtn"
                onClick={() => sendFeedback(item)}
              >
                {item}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Feedback;
