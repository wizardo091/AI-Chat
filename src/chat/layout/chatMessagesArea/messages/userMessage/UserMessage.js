import React from "react";
import { useSelector } from "react-redux";
import pdfIcon from "assets/img/pdf.png"; // make sure to import your images correctly
import txtIcon from "assets/img/txt.png";
import docIcon from "assets/img/doc.png";
import xlsIcon from "assets/img/xls.png";
import pngIcon from "assets/img/png.png";
import jpgIcon from "assets/img/jpg.png";
import fileIcon from "assets/img/file.png";

import "./UserMessage.scss";
import TextTypingComponent from "../../../../components/TextTypingComponent";
import { faClose } from "@fortawesome/free-solid-svg-icons";

const Spinner = () => <div className="upload_spinner"></div>;

export const File = ({ file, uploading = false }) => {
  if (!file) {
    return null; // or some placeholder
  }

  const fileIcons = {
    pdf: pdfIcon,
    txt: txtIcon,
    doc: docIcon,
    xls: xlsIcon,
    png: pngIcon,
    jpg: jpgIcon,
  };

  const extension = file.split(".").pop().toLowerCase();
  const icon = fileIcons[extension] || fileIcon;

  return (
    <div
      className="uploadInfo"
      style={{ position: "relative", display: "flex", marginTop: "5px" }}
    >
      {uploading && (
        <div className="spinnerOverlay">
          <Spinner />
        </div>
      )}
      <img src={icon} alt="" style={{ opacity: uploading ? 0.3 : 1 }} />
      <div>
        <p className="fileName">{file}</p>
        <p className="fileIcon">
          {uploading ? "Uploading ... ..." : extension.toUpperCase()}
        </p>
      </div>
    </div>
  );
};

const UserMessage = React.memo(({ message }) => {
  const uploadFile = message.fileName;
  // const isExtension = process.env.REACT_APP_MODE === "extension";
  const isExtension = useSelector((state) => state.user.mode) === "extension";

  return (
    <div
      className={
        isExtension
          ? "messageContainer userContainer"
          : "messageContainer userContainer_fullPage"
      }
    >
      <div className="messageContent">
        <div class="falseIcon"></div>
        <div
          className="messageText"
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          {message.content && (
            <TextTypingComponent
              className="messageTextContent"
              text={message.content}
              timeToComplete={0}
            />
          )}
          {message.cleanHtmlContent && (
            <div
              dangerouslySetInnerHTML={{ __html: message.cleanHtmlContent }}
            />
          )}

          {uploadFile && (
            <>
              <File file={uploadFile} />
            </>
          )}
        </div>
      </div>
    </div>
  );
});

export default UserMessage;
