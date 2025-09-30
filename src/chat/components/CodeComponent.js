import React, { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { docco } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { CopyToClipboard } from "react-copy-to-clipboard";

const customStyle = {
  'pre': {
    background: '#2d2d2d',  // Custom background color
    padding: "1em",
    borderRadius: '12px',
  }
};

const CodeComponent = ({ language, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ position: "relative" }}>
      <CopyToClipboard text={value} onCopy={handleCopy}>
        <button className="copyBtn" style={{ position: "absolute", top: 0, right: 0 }}>
          {copied ? "Copied!" : "Copy"}
        </button>
      </CopyToClipboard>
      <SyntaxHighlighter language={language || null} style={{...docco, ...customStyle }}>
        {value}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeComponent;
