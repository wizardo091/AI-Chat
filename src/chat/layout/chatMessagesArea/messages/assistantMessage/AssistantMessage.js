import React from "react";
import { useSelector } from "react-redux";

import iconLogo from "assets/logo/icons/icon16.png";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Simple from "./Simple";
import Expandible from "./Expandible";
import TaskList from "./TaskList";
import Feedback from "./Feedback";
import TaskCompleted from "./TaskCompleted";
import Upload from "./Upload";

import "./AssistantMessage.scss";
const File = ({ file }) => {
  if (!file) {
    return null; // or some placeholder
  }

  return (
    <div className="downloadInfo" style={{ display: "flex", marginTop: "5px" }}>
      <img
        src={file.url}
        alt=""
        style={{ aspectRatio: "auto", width: "100%" }}
      />
      <div>
        <a href={file.url} download={file.name} className="fileName">
          <FontAwesomeIcon icon={faDownload} className="downloadIcon" />
          <label>{file.name}</label>{" "}
        </a>
      </div>
    </div>
  );
};

const Assistant = ({ message }) => {
  if (
    message.type === "text" ||
    message.type === "code" ||
    message.type === "html"
  ) {
    return <Simple message={message}></Simple>;
    // return <Expandible message={message}></Expandible>;
  } else if (message.type === "task") {
    return <Expandible message={message}></Expandible>;
  } else if (message.type === "tool_call") {
    // Map tool_call data to Expandible format
    const toolCallMessage = {
      title: message.data.tool_name,
      text: message.data.status === "processing" ? null : message.data.result,
      arguments: message.data.arguments,
      status: message.data.status,
      content: message.content,
    };
    return <Expandible message={toolCallMessage}></Expandible>;
  } else if (message.type === "task_list") {
    return <TaskList message={message}></TaskList>;
  } else if (message.type === "feedback") {
    return <Feedback message={message}></Feedback>;
  } else if (message.type === "finish") {
    return <TaskCompleted message={message}></TaskCompleted>;
  } else if (message.type === "upload") {
    return <Upload message={message}></Upload>;
  }
};

const AssistantMessage = React.memo(({ message }) => {
  // const isExtension = process.env.REACT_APP_MODE === "extension";
  const isExtension = useSelector((state) => state.user.mode) === "extension";

  return (
    <div
      className={
        isExtension
          ? "messageContainer assistantContainer"
          : "messageContainer assistantContainer_fullPage"
      }
    >
      <div
        className="messageContent"
        style={{ alignItems: message.type === "task" ? "center" : null }}
      >
        <img src={iconLogo} alt="Assistant" className="messageIconSelf" />

        <div
          className="messageText"
          style={{
            display: "flex",
            flexDirection: "column",
            width: isExtension ? "401px" : "100%",
          }}
        >
          <Assistant message={message} />
          {message.type === "file" ? <File file={message} /> : <></>}
        </div>
      </div>
    </div>
  );
});

export default AssistantMessage;
