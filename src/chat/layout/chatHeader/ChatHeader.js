import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import chatSessionService from "../../../services/extensionServices/ChatSessionService";
import arrowImage from "assets/img/arrow.png";
import expandIcon from "assets/img/expand2.png";
import fullIcon from "assets/img/full.png";
import cancelImage from "assets/img/cancel.png";
import minimizeIcon from "assets/img/minimize.png";
import logoAvatar from "assets/logo/icons/icon16.png";
import { SETMODE } from "../../../slices/user";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "./ChatHeader.scss";

const ChatHeader = ({ handleMinimize, handleClose }) => {
  const dispatch = useDispatch();
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });
  const [isMin, setIsMin] = useState(false);
  const isConnected = useSelector((state) => state.chatSessions.isConnect);
  const isExtension = useSelector((state) => state.user.mode) === "extension";

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
    if (newTheme) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  };

  const handleMin = () => {
    handleMinimize();
    setIsMin(!isMin);
  };

  const goFull = () => {
    // chatSessionService.goFull();
    dispatch(SETMODE("fullPage"));
  };

  const goSmall = () => {
    dispatch(SETMODE("extension"));
  };

  const commonHeaderContent = (
    <div className="header-content">
      <div
        className={`logo-avatar ${isConnected ? "connected" : "disconnected"}`}
        style={{ display: isExtension && isMin ? "none" : "flex" }}
      >
        <img src={logoAvatar} alt="Autoppia Logo" className="avatar-image" />
        <div className="status-indicator"></div>
      </div>

      <h2 className="title">Playground</h2>
    </div>
  );

  const commonHeaderActions = (
    <div className="header-actions">
      <div
        className="flex"
        style={{ display: isExtension && isMin ? "none" : "flex" }}
      >
        <label className="switch">
          <input
            type="checkbox"
            checked={isDarkMode}
            onChange={() => toggleTheme()}
          />
          <span className="slider">
            <FontAwesomeIcon
              icon={isDarkMode ? faMoon : faSun}
              style={{
                position: "absolute",
                top: "50%",
                left: isDarkMode ? "70%" : "30%",
                transform: "translate(-50%, -50%)",
                transition: "left 0.3s ease-in-out",
                borderRadius: "50%",
                color: "black",
              }}
            />
          </span>
        </label>
      </div>

      {/* ... other common header actions */}
    </div>
  );

  return (
    <div className="handle chat-header">
      {commonHeaderContent}
      {commonHeaderActions}

      {isExtension ? (
        <>
          <div className="flex" onClick={handleMin}>
            <img
              src={isMin ? expandIcon : arrowImage}
              style={{ width: "20px", height: "20px", cursor: "pointer" }}
              alt="Minimize"
            />
          </div>

          <div className="flex" onClick={goFull}>
            <img
              src={fullIcon}
              style={{
                width: "20px",
                height: "20px",
                cursor: "pointer",
                display: isMin ? "none" : "flex",
              }}
              alt="Full"
            />
          </div>

          <div className="flex" onClick={handleClose}>
            <img
              src={cancelImage}
              alt="Close"
              style={{
                width: "20px",
                height: "20px",
                cursor: "pointer",
              }}
            />
          </div>
        </>
      ) : (
        <>
          {/* <div className="flex" onClick={goSmall}>
            <img
              src={minimizeIcon}
              style={{ width: "20px", height: "20px", cursor: "pointer" }}
              alt="Full"
            />
          </div> */}

          {/* <div className="flex" onClick={handleClose}>
            <img
              src={cancelImage}
              alt="Close"
              style={{
                width: "20px",
                height: "20px",
                cursor: "pointer",
              }}
            />
          </div> */}
        </>
      )}
    </div>
  );
};

export default ChatHeader;
