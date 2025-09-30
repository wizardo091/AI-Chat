import iconLogo from "assets/logo/icons/icon16.png";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  CREATESESSION,
  ADDMESSAGE,
  ISCONNECTED,
  ISDISCONNECTED,
  SETSELECTSESSION,
  SELECTSESSION,
  SETUSERMESSAGE
} from "../../../slices/chatSessions";
import { CALCMESSAGE, HANDLEWAERNINGMODAL } from "../../../slices/user";
import "./ChatInitial.scss";
import chatSessionService from "../../../services/extensionServices/ChatSessionService";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons"; // Importing the paper-plane icon
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const ChatInitial = ({ workerIdFromUrl }) => {
  // const isExtension = process.env.REACT_APP_MODE === "extension";
  const isExtension = useSelector((state) => state.user.mode) === "extension";
  // const isExtensionRun = useSelector((state) => state.user.run) === "extension";
  const isExtensionRun = process.env.REACT_APP_RUN === "extension";

  const user = useSelector((state) => state.user.user);
  const currentWorker = useSelector((state) => state.worker.currentWorker);
  const currentTeam = useSelector((state) => state.worker.currentTeam);
  const workers = useSelector((state) => state.worker.workers);
  const currentWorkerData = workers?.find((item) => item.id === currentWorker);
  const currentWorkerVS =
    currentWorkerData?.embedding_database?.openai_vector_store_id;
  let initialMsg =
    "Plan a 3-day trip to see the northern lights in Norway. Also recommend any ideal dates.";

  const dispatch = useDispatch();
  const webSocket = useSelector((state) => state.chatSessions.webSocket);

  const sendInitialMsg = () => {
    dispatch(SETUSERMESSAGE(initialMsg))
    if (user.messages_left >= 0) {
      dispatch(CALCMESSAGE());
      if (isExtensionRun) {
        chatSessionService.create(
          currentWorker,
          currentWorkerVS,
          initialMsg,
          null,
          null,
          user
        );
      } else {
        if (webSocket) {
          webSocket.finish("session changed");
        }
        const requestData = {
          name: "New Chat",
          user: user,
          worker: currentWorker,
          workerIP: currentWorkerData?.ip,
          workerPort: currentWorkerData?.port,
          content: initialMsg,
          teamId: currentTeam, // Will be null for regular workers, has value for teams
        };
        let tempSession = {
          id: "tempID",
          name: "New Chat",
          worker: 1,
          user: 1,
          messages: [
            {
              role: "user",
              content: initialMsg,
            },
          ],
        };
        dispatch(CREATESESSION(requestData));
        dispatch(SETSELECTSESSION(tempSession));
      }
    } else {
      dispatch(HANDLEWAERNINGMODAL());
    }
  };


  

  return (
    <div className="chatInitial">
             {/* Notification banner for auto-selected worker - Commented out */}
       {/* {workerIdFromUrl && currentWorker === workerIdFromUrl && (
         <div className="autoWorkerNotification">
           <div className="notificationContent">
             <span className="notificationIcon">🔗</span>
             <span className="notificationText">
               Worker automatically selected from URL
             </span>
           </div>
         </div>
       )} */}
      <div className="chatLogo">
        <img
          src={iconLogo}
          alt="logo"
          className="messageIcon"
          style={{ width: "64px" }}
        />
        <h2>How can I help you?</h2>
      </div>
      <div className="chatExample">
        <div
          className={
            isExtension ? "chatExampleCard" : "chatExampleCard_fullPage"
          }
        >
          <div onClick={sendInitialMsg}>
            <p className="first">🚀 Register new client</p>
            <p className="second">Using API or browser UI</p>

            <FontAwesomeIcon
              icon={faPaperPlane}
              id="sendMsg"
              alt="Send"
              className="send-icon"
              type="file"
            />
          </div>
          <div
            onClick={sendInitialMsg}
            style={{ display: isExtension ? "none" : "block" }}
          >
            <p className="first">📄 Analyze document</p>
            <p className="second">Extract or summarize a document</p>

            <FontAwesomeIcon
              icon={faPaperPlane}
              id="sendMsg"
              alt="Send"
              className="send-icon"
              type="file"
            />
          </div>
        </div>
        <div
          className={
            isExtension ? "chatExampleCard" : "chatExampleCard_fullPage"
          }
        >
          <div
            onClick={sendInitialMsg}
            style={{ display: isExtension ? "none" : "block" }}
          >
            <p className="first">🔍 Search & filter data</p>
            <p className="second">Find specific information quickly</p>

            <FontAwesomeIcon
              icon={faPaperPlane}
              id="sendMsg"
              alt="Send"
              className="send-icon"
              type="file"
            />
          </div>
          <div onClick={sendInitialMsg}>
            <p className="first">⚡ Quick automation</p>
            <p className="second">Automate repetitive tasks</p>

            <FontAwesomeIcon
              icon={faPaperPlane}
              id="sendMsg"
              alt="Send"
              className="send-icon"
              type="file"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInitial;
