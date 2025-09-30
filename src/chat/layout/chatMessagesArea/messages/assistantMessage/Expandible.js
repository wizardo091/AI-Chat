import React, { useState, useEffect } from "react";
import iconLogo from "assets/logo/icons/icon16.png";
import checkIcon from "assets/img/checked.png";
import multiplyIcon from "assets/img/multiply.png";
import {
  faChevronDown,
  faChevronUp,
  faPause,
  faPlay,
  faCheck,
  faCopy,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// import { faExpand } from "@fortawesome/free-solid-svg-icons";
import TextTypingComponent from "chat/components/TextTypingComponent";

import "./Expandible.scss";

// Helper function to extract tool-call content
const extractToolCall = (content) => {
  if (!content) return null;
  
  const toolCallMatch = content.match(/<tool-call>(.*?)<\/tool-call>/s);
  return toolCallMatch ? toolCallMatch[1].trim() : null;
};

// Helper function to format arguments as query parameters
const formatArgumentsAsQueryParams = (args) => {
  try {
    const argsObj = typeof args === 'string' ? JSON.parse(args) : args;
    return Object.entries(argsObj)
      .map(([key, value]) => `${key}=${value}`)
      .join('&');
  } catch (error) {
    console.error("Error formatting arguments:", error);
    return args; // Return original if parsing fails
  }
};

const Expandible = ({ message }) => {
  const [isExpand, setIsExpand] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isPause, setIsPause] = useState(false);
  const [copied, setCopied] = useState(false);

  // Extract tool-call content if present
  const toolCallContent = extractToolCall(message.content);
  const isProcessing = message.status === "processing" || !message.text;

  useEffect(() => {
    let intervalId;

    if (!message.text && !isPause) {
      intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer + 1);
      }, 1000);
    }

    return () => {
      clearInterval(intervalId);
    };
  }, [message.text, isPause]);

  const formatTimer = () => {
    const minutes = Math.floor(timer / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (timer % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const changeExpand = () => {
    setIsExpand(!isExpand);
  };

  const handlePause = () => {
    setIsPause(!isPause);
  };

  const handleCopy = () => {
    if (message.text) {
      navigator.clipboard.writeText(message.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Render status icon based on message status or text
  const StatusIcon = () => {
    if (isProcessing) {
      return (
        <FontAwesomeIcon 
          icon={faSpinner} 
          className="loading-spinner" 
          style={{ height: "20px", width: "20px" }}
        />
      );
    } else if (message.text === "Failed" || message.text?.includes("Error")) {
      return (
        <img
          src={multiplyIcon}
          style={{ height: "20px", width: "20px" }}
          alt="Error"
        />
      );
    } else {
      return (
        <img
          src={checkIcon}
          style={{ height: "20px", width: "20px" }}
          alt="Success"
        />
      );
    }
  };

  const StatusText = () => {
    if (isProcessing) {
      return "Processing...";
    } else if (message.text === "Failed" || message.text?.includes("Error")) {
      return "Failed";
    } else {
      return "Completed";
    }
  };

  const getStatusColor = () => {
    if (message.text === "Failed" || message.text?.includes("Error")) {
      return "#ff6b6b";
    }
    return null;
  };

  return (
    <div
      style={{ display: "flex", flexDirection: "column", cursor: "pointer" }}
      className="toggle-button"
    >
      <div
        className={message.text ? "card-head" : "card-head-activate"}
        onClick={changeExpand}
      >
        <div style={{ paddingLeft: "20px", width: "100%" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              minHeight: "48px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexGrow: 1 }}>
              <StatusIcon />
              <p 
                style={{ 
                  margin: 0, 
                  padding: 0,
                  fontWeight: "500",
                }} 
                id="toggle-button-1"
              >
                {message.title}
              </p>
              <span 
                style={{ 
                  fontSize: "12px",
                  fontWeight: "500", 
                  color: getStatusColor() || (isProcessing ? "#0066cc" : "#4CAF50"),
                  backgroundColor: isProcessing ? "#e6f2ff" : "#e8f5e9",
                  padding: "3px 10px",
                  borderRadius: "12px",
                  display: "inline-flex",
                  alignItems: "center",
                  marginLeft: "8px",
                }}
              >
                <StatusText />
              </span>
            </div>
          </div>
        </div>

        <div style={{ padding: "0 20px", display: "flex", alignItems: "center" }}>
          {isExpand ? (
            <FontAwesomeIcon icon={faChevronUp} className="expandIcon" />
          ) : (
            <FontAwesomeIcon icon={faChevronDown} className="expandIcon" />
          )}
        </div>
      </div>
      <div
        className="card-content"
        style={{ display: isExpand ? "flex" : "none", flexDirection: "column" }}
      >

        {/* Display arguments if available */}
        {message.arguments && (
          <div className="tool-arguments">
            <p className="tool-section-title">Arguments:</p>
            <div className="tool-arguments-content">
              {formatArgumentsAsQueryParams(message.arguments)}
            </div>
          </div>
        )}

        {/* Display tool-call content if available */}
        {isProcessing && (
          <div className="tool-call-content">
            {/* <div dangerouslySetInnerHTML={{ __html: toolCallContent.replace(/\n/g, '<br>') }} /> */}
            <div className="loading-dots-container">
              <div className="loading-dot dot1"></div>
              <div className="loading-dot dot2"></div>
              <div className="loading-dot dot3"></div>
            </div>
          </div>
        )}
        
        {/* Display result */}
        {message.text && (
          <div className="card-content tool-result">
            <div className="tool-result-header">
              <p className="tool-section-title">Result:</p>
              <button 
                className="copy-button" 
                onClick={handleCopy}
                title="Copy result"
              >
                <FontAwesomeIcon icon={faCopy} />
                {copied && <span className="copied-text">Copied!</span>}
              </button>
            </div>
            <TextTypingComponent
              className="messageTextContent"
              text={message.text}
              timeToComplete={0}
            />
          </div>
        )}

        <div className="flexGridCenter">
          <button className="chatBtn mx-0">
            {message.text ? (
              <FontAwesomeIcon icon={faCheck} />
            ) : (
              <FontAwesomeIcon
                icon={!isPause ? faPause : faPlay}
                onClick={handlePause}
              />
            )}
          </button>
          <div className="expendTime">{formatTimer()}</div>
        </div>
      </div>
    </div>
  );
};

export default Expandible;
