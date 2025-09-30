import React, {useState, useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import ChatSidebarBody from "./ChatSidebarBody";
import ChatHeader from "../chatHeader/ChatHeader";

import "./ChatSidebar.scss";
const ChatSidebar = ({ setSelectChatSession, handleSideBar, workerIdFromUrl }) => {
  // const isExtension = process.env.REACT_APP_MODE === "extension";

  // Add window resize listener
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [isSmallerScreen, setIsSmallerScreen] = useState(window.innerWidth <= 768);
  
  useEffect(() => {
    const handleResize = () => {
      setIsSmallerScreen(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isExtension = useSelector((state) => state.user.mode) === "extension";
  return (
    <div className={isExtension || isSmallScreen ? "chatSidebar" : "chatSidebar_fullPage"} style={!isExtension && isSmallScreen ? {height: "calc(100vh - 65px)", bottom: "0", borderRadius: "0", ...(isSmallerScreen && {width: "100%"})} : {}}>
      {isExtension || isSmallScreen ? <></> : <ChatHeader />}
      <ChatSidebarBody
        setSelectChatSession={setSelectChatSession}
        handleSideBar={handleSideBar}
        workerIdFromUrl={workerIdFromUrl}
      />
    </div>
  );
};

export default ChatSidebar;
