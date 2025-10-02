import React, { useRef, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ChatHeader from "./layout/chatHeader/ChatHeader";
import ChatMessagesArea from "./layout/chatMessagesArea/ChatMessagesArea";
import ChatUserInput from "./layout/chatUserInput/ChatUserInput";
import ChatSidebar from "./layout/chatSidebar/ChatSidebar";
import NewChat from "./layout/newChat/NewChat";
import DraggableChatComponent from "./DraggableChatComponent";
import {
  faEdit,
  faChevronLeft,
  faChevronRight,
  faMinimize,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { INITIALSESSION } from "../slices/chatSessions";
import { SETMODE } from "../slices/user";
import "./ChatComponent.scss";

const ChatComponent = ({ workerIdFromUrl }) => {
  const dispatch = useDispatch();
  const [isMin, setIsMin] = useState(false);
  const showSpinner = useSelector((state) => state.chatSessions.showSpinner);
  const [isAppClosed, setIsAppClosed] = useState(false);
  const [dragPosition, setDragPosition] = useState();
  const [toggleSidebar, setToggleSidebar] = useState(false);
  const draggableRef = useRef(null); // Ref for the Draggable component
  const toggleSidebarRef = useRef(null);

  const [selectChatSession, setSelectChatSession] = useState(null);

  const isExtension = useSelector((state) => state.user.mode) === "extension";

  // const isExtension = process.env.REACT_APP_MODE === "extension";

  const handleMinimize = () => {
    setIsMin(!isMin);
  };

  const handleClose = () => {
    setIsAppClosed(true);
  };

  const handleSideBar = () => {
    setToggleSidebar(!toggleSidebar);
  };

  const creatNewChat = () => {
    dispatch(INITIALSESSION(null));
  };

  const goSmall = () => {
    dispatch(SETMODE("extension"));
  };

  useEffect(() => {
    if (isMin) {
      setDragPosition({ x: 0, y: 0 });
    }
  }, [isMin]);

  // Add window resize listener
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isExtension || isSmallScreen ? (
        <DraggableChatComponent
          isMin={isMin}
          isAppClosed={isAppClosed}
          extension={isExtension}
        >
          {!isMin && toggleSidebar && (
            <div ref={toggleSidebarRef}>
              <ChatSidebar
                setSelectChatSession={setSelectChatSession}
                handleSideBar={handleSideBar}
                workerIdFromUrl={workerIdFromUrl}
              />
            </div>
          )}
          <div
            className={
              isMin ? "chatMin" : isExtension ? "chat" : "chat_fullPage"
            }
          >
            <ChatHeader
              handleMinimize={handleMinimize}
              handleClose={handleClose}
            />
            {!isMin && (
              <>
                {showSpinner && (
                  <div
                    className="spinner"
                    style={{
                      position: "absolute",
                      bottom: "50%",
                      right: "50%",
                      translate: "50% 50%",
                    }}
                  ></div>
                )}
                <NewChat
                  handleSideBar={handleSideBar}
                  selectChatSession={selectChatSession}
                  setSelectChatSession={setSelectChatSession}
                />
                <ChatMessagesArea workerIdFromUrl={workerIdFromUrl} />
                <ChatUserInput />
              </>
            )}
          </div>
        </DraggableChatComponent>
      ) : (
        <div className="lightTheme">
          <div className="chatContainer_fullPage">
            {showSpinner && (
              <div
                className="spinner"
                style={{
                  position: "absolute",
                  bottom: "50%",
                  right: "50%",
                  translate: "50% 50%",
                }}
              ></div>
            )}
            {!toggleSidebar && (
              <ChatSidebar workerIdFromUrl={workerIdFromUrl} />
            )}
            <div
              className="chat_fullPage"
              style={{ padding: toggleSidebar ? "0" : "0 0 0 300px" }}
            >
              {isExtension && (
                <div className="chatGoSmall" onClick={goSmall}>
                  <FontAwesomeIcon
                    icon={faMinimize}
                    id="faMultiply"
                    alt="faMultiply"
                    style={{ height: "20px", width: "20px" }}
                    className="closeSidebar"
                  />
                </div>
              )}
              {!toggleSidebar ? (
                <div className="chatSidebarClose" onClick={handleSideBar}>
                  <FontAwesomeIcon
                    icon={faChevronLeft}
                    id="faMultiply"
                    alt="faMultiply"
                    style={{ height: "15px", width: "15px" }}
                    className="closeSidebar"
                  />
                </div>
              ) : (
                <>
                  <div className="chatSidebarOpen">
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      id="faMultiply"
                      alt="faMultiply"
                      style={{ height: "15px", width: "15px" }}
                      onClick={handleSideBar}
                      className="closeSidebar"
                    />
                  </div>
                  <div className="chatSidebarEdit">
                    <FontAwesomeIcon
                      icon={faEdit}
                      id="faMultiply"
                      alt="faMultiply"
                      style={{ height: "20px", width: "20px" }}
                      onClick={creatNewChat}
                      className="closeSidebar"
                    />
                  </div>
                </>
              )}
              <ChatMessagesArea workerIdFromUrl={workerIdFromUrl} />
              <ChatUserInput />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatComponent;
