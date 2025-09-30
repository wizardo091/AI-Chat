import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Prism from "prismjs";
import { CopyToClipboard } from "react-copy-to-clipboard";
// import 'prismjs/themes/prism.css'; // Choose the theme you like
// import "prismjs/themes/prism-tomorrow.css"; // Importing a dark theme
import "./CodeTypingComponent.scss";

const CodeTypingComponent = ({ code, codeLanguage, timeToComplete = 150 }) => {
  const [displayedCode, setDisplayedCode] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  // const isExtension = process.env.REACT_APP_MODE === "extension";
  const isExtension = useSelector((state) => state.user.mode) === "extension";

  // Incrementally display the code
  useEffect(() => {
    if (!code || currentIndex >= code.length) return;

    const timeoutId = setTimeout(() => {
      setDisplayedCode((prev) => prev + code[currentIndex]);
      setCurrentIndex((prev) => prev + 1);
    }, timeToComplete);

    return () => clearTimeout(timeoutId);
  }, [code, timeToComplete, currentIndex, displayedCode]);

  // Run Prism.highlightAll() after each change to displayedCode
  useEffect(() => {
    Prism.highlightAll();
  }, [displayedCode]);

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const languajeClassName = "language-" + codeLanguage;

  return (
    <pre
      className="language-"
      style={{
        borderRadius: "12px",
        overflow: "auto",
        width: isExtension ? "401px" : "100%",
        position: "relative"
      }}
    >
      <CopyToClipboard text={code} onCopy={handleCopy}>
        <button className="copyBtn" style={{ position: "absolute", top: 0, right: 0 }}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </CopyToClipboard>
      {timeToComplete !== 0 ? (
        <code className={languajeClassName}>{displayedCode}</code>
      ) : (
        <code className={languajeClassName}>{code}</code>
      )}
    </pre>
  );
};

export default CodeTypingComponent;
