import React, { useState, useEffect } from "react";
import DOMPurify from "dompurify"; // Make sure to install this package

import "./HtmlTypingComponent.scss";

const HtmlTypingComponent = ({ cleanHtmlContent, timeToComplete = 150 }) => {
  const [displayedHtml, setDisplayedHtml] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sanitize the HTML content
  const sanitizedHtml =
    '<div class="prettyHtml">' +
    DOMPurify.sanitize(cleanHtmlContent) +
    "</div>";

  useEffect(() => {
    // If there's no HTML content or we've reached the end, do nothing
    if (!sanitizedHtml || currentIndex >= sanitizedHtml.length) return;

    // Schedule the typing of the next character
    const timeoutId = setTimeout(() => {
      // Add the next character to the displayed HTML
      setDisplayedHtml((prev) => prev + sanitizedHtml[currentIndex]);
      // Move to the next character
      setCurrentIndex((prev) => prev + 1);
    }, timeToComplete);

    // Clean up the timeout if the component is unmounted or the HTML changes
    return () => clearTimeout(timeoutId);
  }, [sanitizedHtml, timeToComplete, currentIndex, displayedHtml]);

  return <div dangerouslySetInnerHTML={{ __html: displayedHtml }} />;
};

export default HtmlTypingComponent;
