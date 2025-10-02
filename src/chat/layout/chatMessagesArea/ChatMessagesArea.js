import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from "react";
import { useSelector, useDispatch } from "react-redux";
import logoIcon from "assets/logo/icons/icon16.png";
import UserMessage from "./messages/userMessage/UserMessage";
import AssistantMessage from "./messages/assistantMessage/AssistantMessage";
import ChatInitial from "./ChatInitial";
import "./ChatMessagesArea.scss";
import WarningModal from "../../components/Modal";
import UserModal from "../../components/UserModal";
import WorkerModal from "../../components/WorkerModal";
import ChatSessionModal from "../../components/ChatSessionModal";
import BrowseModal from "../../../components/BrowseModal";
import {
  HANDLEBROWSEMODAL,
  TOGGLEPINNEDWORKER,
  TOGGLEPINNEDTEAM,
} from "../../../slices/user";
import { SETTEAM, SETMANAGERWORKER, SETWORKER } from "../../../slices/worker";

import ChatSidebarBody from "../chatSidebar/ChatSidebarBody";
import iconLogo from "assets/logo/icons/icon16.png";

const ChatMessagesArea = ({ workerIdFromUrl }) => {
  const [messages, setMessages] = useState([]);
  const [userMsg, setUserMsg] = useState(false);
  const chatContentRef = useRef(null);
  const isExtension = useSelector((state) => state.user.mode) === "extension";

  const dispatch = useDispatch();
  const browseModalOpen = useSelector((state) => state.user.browseModal);
  const teams = useSelector((state) => state.worker.teams);
  const pinnedTeams = useSelector((state) => state.user.pinnedTeams);
  const pinnedWorkers = useSelector((state) => state.user.pinnedWorkers);
  const currentTeam = useSelector((state) => state.worker.currentTeam);

  const workers = useSelector((state) => state.worker.workers);
  const currentWorker = useSelector((state) => state.worker.currentWorker);

  // Pinned workers and teams are now managed by Redux.

  const changeWorker = (id) => {
    // Use SETWORKER to ensure mutual exclusivity with team selection
    dispatch(SETWORKER(id));

    // Automatically pin the selected worker if not already pinned
    if (!pinnedWorkers.includes(id)) {
      dispatch(TOGGLEPINNEDWORKER(id));
    }

    // Add logic here to handle worker selection (e.g., createSession if needed)
  };

  const selectTeam = (teamId) => {
    dispatch(SETTEAM(teamId));

    // Find the manager worker from the workers list and set it as currentWorker
    const managerWorker = workers?.find(
      (worker) => worker.name === "Manager Worker"
    );
    if (managerWorker) {
      dispatch(SETMANAGERWORKER(managerWorker.id));
    }

    // Automatically pin the selected team if not already pinned
    if (!pinnedTeams.includes(teamId)) {
      dispatch(TOGGLEPINNEDTEAM(teamId));
    }

    // Add logic here to handle team selection (e.g., filter workers by team)
  };

  const toggleWorkerPin = (workerId) => {
    dispatch(TOGGLEPINNEDWORKER(workerId));
  };

  const toggleTeamPin = (teamId) => {
    dispatch(TOGGLEPINNEDTEAM(teamId));
  };

  const selectSession = useSelector(
    (state) => state.chatSessions.selectSession
  );

  useEffect(() => {
    if (selectSession) {
      const messages = selectSession.messages ? selectSession.messages : [];
      let updatedMessages = [...messages];
      let flag = false;
      let tempText = "";

      updatedMessages = updatedMessages
        .filter((message) => message.role != null)
        .reduce((acc, message, i, arr) => {
          if (message.role === "user") {
            flag = true;
            tempText = "";
          }

          if (message.role === "assistant" && flag) {
            message = { ...message, icon: true };
            flag = false;
          }

          if (
            message.role === "assistant" &&
            message.type === "text" &&
            message.new
          ) {
            tempText += message.content;
            if (tempText !== message.content) {
              acc[acc.length - 1] = {
                ...acc[acc.length - 1],
                content: tempText,
              };
              return acc;
            }
          }

          // Check for the previous message
          const nextMessage = arr[i + 1];

          // Skip adding this message to acc if it is not the last in a consecutive series of 'task' or 'upload'
          if (
            nextMessage &&
            ["tool_call", "upload"].includes(nextMessage.type) &&
            nextMessage.type === message.type
          ) {
            // Continue to the next iteration without adding the current message
            return acc;
          }

          acc.push(message);

          // if (
          //   ["task", "upload"].includes(message.type) &&
          //   i < updatedMessages.length - 1 &&
          //   message.text == null
          // ) {
          //   setUserMsg(true);
          // } else {
          //   acc.push(message);
          // }

          return acc;
        }, []);

      setMessages(updatedMessages); // Update the state with the new array
      setUserMsg(updatedMessages[updatedMessages.length - 1]?.role === "user");
    } else {
      setMessages(null);
    }
  }, [selectSession?.messages]);

  useEffect(() => {
    if (chatContentRef.current) {
      chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
    }
  }, [messages]);

  // Auto-select worker from URL parameter when workers are loaded
  useEffect(() => {
    if (workerIdFromUrl && workers && workers.length > 0) {
      // Check if the worker ID from URL exists in the workers list
      const workerExists = workers.find(
        (worker) => worker.id === workerIdFromUrl
      );
      if (workerExists && currentWorker !== workerIdFromUrl) {
        // Only change if the worker is different from current selection
        console.log(
          `🚀 Auto-selecting worker ${workerIdFromUrl} from URL parameter in ChatMessagesArea`
        );
        changeWorker(workerIdFromUrl);
      }
    }
  }, [workerIdFromUrl, workers, currentWorker]);

  const getMessageComponent = useCallback((message, key) => {
    switch (message.role) {
      case "user":
        return <UserMessage key={key} message={message} />;
      case "assistant":
        return <AssistantMessage key={key} message={message} />;
      default:
        return <div key={key}>Unknown role</div>;
    }
  }, []);

  return (
    <div
      className="chat-content-area"
      id="chatContentArea"
      ref={chatContentRef}
    >
      {messages ? (
        <>
          {messages.map((message, index) =>
            getMessageComponent(message, index)
          )}
          {userMsg && (
            <div
              className={
                isExtension
                  ? "messageContainer assistantContainer"
                  : "messageContainer assistantContainer_fullPage"
              }
              id="loading"
            >
              <div className="messageContent">
                <img src={logoIcon} alt="Logo" className="messageIconTTT" />
                <div className="loading-indicator">
                  <div className="loading-dot dot1"></div>
                  <div className="loading-dot dot2"></div>
                  <div className="loading-dot dot3"></div>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <ChatInitial workerIdFromUrl={workerIdFromUrl} />
      )}
      <WarningModal />
      <UserModal />
      <WorkerModal />
      <ChatSessionModal />
      <BrowseModal
        open={browseModalOpen}
        onClose={() => dispatch(HANDLEBROWSEMODAL())}
        workers={workers}
        teams={teams}
        currentWorker={currentWorker}
        currentTeam={currentTeam}
        changeWorker={changeWorker}
        selectTeam={selectTeam}
        pinnedWorkers={pinnedWorkers}
        pinnedTeams={pinnedTeams}
        toggleWorkerPin={toggleWorkerPin}
        toggleTeamPin={toggleTeamPin}
        iconLogo={iconLogo}
        workerIdFromUrl={workerIdFromUrl}
      />
    </div>
  );
};

export default ChatMessagesArea;
