import React, { useRef, useState } from "react";
import Draggable from "react-draggable";

const DraggableChatComponent = ({ isMin, isAppClosed, children, extension = true }) => {
  const [dragPosition, setDragPosition] = useState();
  const draggableRef = useRef(null);

  return (
    <div
      className="lightTheme"
      style={{ display: isAppClosed ? "none" : "block" }}
    >
      {extension ? (
        <Draggable
          handle=".handle"
          bounds="body"
          position={dragPosition}
        onDrag={(e, data) => {
          /* ... your drag logic ... */
        }}
        nodeRef={draggableRef}
      >
        <div className="chatContainer" ref={draggableRef}>
          <div className={isMin ? "chatMin" : "chat"} ref={draggableRef}>
            {children}
          </div>
        </div>
      </Draggable>
      ) : (
        <div className="chatContainer_fullPage">
          {children}
        </div>
      )}
    </div>
  );
};

export default DraggableChatComponent;
