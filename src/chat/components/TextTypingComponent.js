import React, { useState, useEffect } from "react";
import "./TextTypingComponent.scss";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import CodeComponent from "./CodeComponent";

const TextTypingComponent = ({ text, timeToComplete = 150 }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!text) {
      return;
    }
    // If we've reached the end of the text, we don't need to do anything.
    if (currentIndex >= text.length) return;

    // Schedule the typing of the next character.
    const timeoutId = setTimeout(() => {
      // Add the next character to the displayed text.
      setDisplayedText((prev) => prev + text[currentIndex]);
      // Move the current index to the next character.
      setCurrentIndex((prev) => prev + 1);
    }, timeToComplete);

    // Make sure to clear the timeout if the element is unmounted
    // or the text changes, to avoid memory leaks or incorrect behavior.
    return () => clearTimeout(timeoutId);
  }, [text, timeToComplete, currentIndex, displayedText]);

  // Render the text that's been "typed" so far.
  // return timeToComplete !== 0 ? (
  //   <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
  //     {displayedText}
  //   </ReactMarkdown>
  // ) : (
  //   <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{text}</ReactMarkdown>
  // );

  return (
    <ReactMarkdown
      components={{
        code({ node, inline, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || "");
          return !inline && match ? (
            <CodeComponent
              language={match[1]}
              value={String(children).replace(/\n$/, "")}
              {...props}
            />
          ) : (
            <code className={className} {...props}>
              {children}
            </code>
          );
        },
      }}
    >
      {text}
    </ReactMarkdown>
  );
};

export default TextTypingComponent;
