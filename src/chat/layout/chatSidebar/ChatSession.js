import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  faEdit,
  faTrash,
  faCheck,
  faMessage,
} from "@fortawesome/free-solid-svg-icons"; // Importing the paper-plane icon
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "./ChatSession.scss";

const ChatSession = ({
  setSelectItem,
  selectItem,
  session,
  deleteSession,
  updateSession,
  selectSession,
}) => {
  const [title, setTitle] = useState(session.name);

  const isExtension = useSelector((state) => state.user.mode) === "extension";
  const maxLength1 = isExtension ? 35 : 37;
  const maxLength2 = isExtension ? 30 : 32;
  const maxLength = selectItem ? maxLength2 : maxLength1;
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    if (selectItem === false) {
      setEdit(false);
    }
  }, [selectItem]);

  const handleSelectItem = () => {
    setSelectItem(session.id);
    selectSession(session.id);
  };

  const handleInput = (e) => {
    e.stopPropagation();
    setTitle(e.target.value);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    setEdit(true);
  };

  const handleUpdate = (e) => {
    e.stopPropagation();
    setEdit(false);
    updateSession(session.id, title);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteSession(session.id);
  };

  return (
    <div
      className={selectItem ? "chatSessionSelected" : "chatSession"}
      onClick={handleSelectItem}
    >
      {/* <FontAwesomeIcon
        icon={faMessage}
        id="faMessage"
        alt="faMessage"
        className="faMessage"
      /> */}
      {!edit ? (
        <div style={{ width: "100%", overflow: "hidden", padding: "0 5px" }}>
          <span style={{ display: "inline", overflow: "hidden" }}>
            {title.length > maxLength
              ? title.substring(0, maxLength) + "..."
              : title}
          </span>
        </div>
      ) : (
        <input
          style={{ width: "80%" }}
          className="editInput"
          value={title}
          onClick={(e) => e.stopPropagation()}
          onChange={handleInput}
        />
      )}

      {selectItem &&
        (!edit ? (
          <>
            <FontAwesomeIcon
              icon={faEdit}
              id="uploadIcon"
              alt="Upload"
              className="upload-icon"
              onClick={handleEdit}
            />
            <div style={{ width: "5px" }}></div>

            <FontAwesomeIcon
              icon={faTrash}
              id="uploadIcon"
              alt="Upload"
              className="upload-icon"
              onClick={handleDelete}
            />
          </>
        ) : (
          <FontAwesomeIcon
            icon={faCheck}
            id="uploadIcon"
            alt="Upload"
            className="upload-icon"
            onClick={handleUpdate}
          />
        ))}
    </div>
  );
};

export default ChatSession;
