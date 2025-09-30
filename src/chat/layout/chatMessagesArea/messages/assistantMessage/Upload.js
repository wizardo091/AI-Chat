import { File } from "../../../chatMessagesArea/messages/userMessage/UserMessage";
import "./Upload.scss";

const Upload = ({ message }) => {
  return (
    <File
      file={message.fileName}
      uploading={message.text == undefined ? true : false}
    />
  );
};

export default Upload;
