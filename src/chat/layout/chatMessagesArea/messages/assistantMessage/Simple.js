import React, { useState } from "react";
import TextTypingComponent from "chat/components/TextTypingComponent";
import CodeTypingComponent from "../../../../components/CodeTypingComponent";
import HtmlTypingComponent from "../../../../components/HtmlTypingComponent/HtmlTypingComponent";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb, faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

import "./AssistantMessage.scss";

const Simple = ({ message }) => {
  const [showThinking, setShowThinking] = useState(false);

  // Extract thinking content if present
  const hasThinking = message.content && message.content.includes("<thinking>");
  const thinkingMatch = hasThinking ? message.content.match(/<thinking>(.*?)<\/thinking>/s) : null;
  const thinkingContent = thinkingMatch ? thinkingMatch[1].trim() : null;
  
  // Extract main content (removing thinking parts)
  const mainContent = hasThinking 
    ? message.content.replace(/<thinking>.*?<\/thinking>/s, "").trim()
    : message.content;

  return (
    <div>
      {/* Display thinking toggle button if thinking content exists */}
      {thinkingContent && (
        <div 
          className="thinking-toggle" 
          onClick={() => setShowThinking(!showThinking)}
          style={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            marginBottom: "8px",
            padding: "4px 8px",
            borderRadius: "4px",
            background: "rgba(0, 0, 0, 0.03)",
            width: "fit-content"
          }}
        >
          <FontAwesomeIcon 
            icon={faLightbulb} 
            style={{ marginRight: "6px", color: "#888" }}
          />
          <span style={{ fontSize: "12px", color: "#666" }}>
            Thinking process {showThinking ? 
              <FontAwesomeIcon icon={faChevronUp} size="xs" /> : 
              <FontAwesomeIcon icon={faChevronDown} size="xs" />}
          </span>
        </div>
      )}

      {/* Display thinking content if toggled on */}
      {showThinking && thinkingContent && (
        <div 
          className="thinking-content"
          style={{
            background: "rgba(0, 0, 0, 0.03)",
            padding: "10px",
            borderLeft: "3px solid #ccc",
            marginBottom: "10px",
            borderRadius: "4px",
            fontStyle: "italic",
            color: "#666"
          }}
        >
          <TextTypingComponent
            className="messageThinkingContent"
            text={thinkingContent}
            timeToComplete={0}
          />
        </div>
      )}

      {/* Main content section */}
      {mainContent && (
        <TextTypingComponent
          className="messageTextContent"
          text={mainContent}
          timeToComplete={0} //streaming
        />
      )}
      
      {message.html && (
        <HtmlTypingComponent
          className="messageTextContent"
          cleanHtmlContent={message.html}
          timeToComplete={0}
        />
      )}
      
      {message.code && (
        <CodeTypingComponent
          code={message.code}
          className="messageTextContent"
          codeLanguage={message.language}
          timeToComplete={0}
        />
      )}
    </div>
  );
};

export default Simple;
