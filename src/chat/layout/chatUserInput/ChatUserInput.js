import React, { useState, useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  CREATESESSION,
  ADDMESSAGE,
  ISCONNECTED,
  ISDISCONNECTED,
  SETSELECTSESSION,
  SETUSERMESSAGE
} from "../../../slices/chatSessions";
import { CALCMESSAGE, HANDLEWAERNINGMODAL, SETUSER } from "../../../slices/user";
import chatSessionService from "../../../services/extensionServices/ChatSessionService";
import messagingService from "../../../services/extensionServices/MessagingService";
import {
  faFileCirclePlus,
  faPaperclip,
  faPaperPlane,
  faCirclePlus,
  faRedo,
  faPause
} from "@fortawesome/free-solid-svg-icons"; // Importing the paper-plane icon
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./ChatUserInput.scss";
import UserMessage, { File } from "../chatMessagesArea/messages/userMessage/UserMessage";

const ChatUserInput = () => {
  const dispatch = useDispatch();
  // const isExtension = process.env.REACT_APP_MODE === "extension";
  const isExtension = useSelector((state) => state.user.mode) === "extension";
  // const isExtensionRun = useSelector((state) => state.user.run) === "extension";
  const isExtensionRun = process.env.REACT_APP_RUN === "extension";

  const selectSession = useSelector(
    (state) => state.chatSessions.selectSession
  );
  const webSocket = useSelector((state) => state.chatSessions.webSocket);
  const chatSession = useSelector((state) => state.chatSessions.selectSession);
  const user = useSelector((state) => state.user.user);
  const currentWorker = useSelector((state) => state.worker.currentWorker);
  const currentTeam = useSelector((state) => state.worker.currentTeam);
  const workers = useSelector((state) => state.worker.workers);
  const teams = useSelector((state) => state.worker.teams);
  const [isResponding, setIsResponding] = useState(false);

  const currentWorkerData = workers?.find((item) => item.id == currentWorker);

  const currentTeamData = teams?.find((item) => item.id == currentTeam)?.workers?.map(
    (item) => {
      return {
        name: item.name,
        description: item.system_prompt.prompt,
        ip: item.ip,
        port: item.port,
      }
    }
  );

  const currentWorkerVS =
    currentWorkerData?.embedding_database?.openai_vector_store_id;
  const userMessage = useSelector((state) => state.chatSessions.userMessage)
  const [userInput, setUserInput] = useState("");
  const [userInputDiaplay, setUserInputDisplay] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedFileName, setSelectedFileName] = useState("")

  const [rows, setRows] = useState(1);
  const maxRows = 5;

  useEffect(() => {
    if (webSocket) {
      const newData = {
        type: "command",
        command: "process.new_message",
        data: {
          role: "user",
          content: userInput || userMessage,
          fileName: selectedFile?.name,
        },
      };
      if (selectedFile) {
        newData.data.fileName = selectedFileName
        newData.data.file = selectedFile;
      }

      if (userInput.trim() !== "" || userMessage.trim() !== "") {
        dispatch(ADDMESSAGE(newData.data));
        webSocket
          .start(handleOpen, handleClose, handleMessage)
          .then(() => {
            webSocket.sendMessage(newData);
            // setIsResponding(true)
            dispatch(SETUSERMESSAGE(""))
            setUserInput(""); // Clear the input field after sending the message
            setSelectedFile(null);
          })
          .catch(() => {
            console.log("Failed to establish WebSocket connection.");
          });
      }
    }
  }, [webSocket]);

  function handleOpen() {
    console.log("WebSocket connection established");
    dispatch(ISCONNECTED(true));
  }

  function handleClose() {
    console.log("WebSocket connection closed");
    dispatch(ISDISCONNECTED(false));
  }

  function handleMessage(msg) {
    dispatch(ADDMESSAGE(msg));
  }

  // Update the state as the user types in the input field
  const handleInputChange = (event) => {
    
    const textareaLineHeight = 24;
    const previousRows = event.target.rows;
    event.target.rows = 1;

    const currentRows = Math.floor(
      event.target.scrollHeight / textareaLineHeight
    );

    if (currentRows === previousRows) {
      event.target.rows = currentRows;
    }

    if (currentRows >= maxRows) {
      event.target.rows = maxRows;
      event.target.scrollTop = event.target.scrollHeight;
    }

    setRows(currentRows < maxRows ? currentRows : maxRows);
    setUserInput(event.target.value);
    setUserInputDisplay(event.target.value);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    // You can perform additional actions with the selected file here, such as displaying its information.
  };

  const adjustRows = (element) => {
    if (element) {
      element.rows = rows;
    }
  };

  const handleSendMessage = () => {
    // setIsResponding(true);
    sendMessage();
  };

  const handlePauseResponse = () => {
    // const msg = {
    //   type: "command",
    //   command: "process.stop_run",
    // }
    // webSocket.sendMessage(msg);
    // setIsResponding(false);
  };

  const uploadFile = async (file) => {
    try {
      // Create FormData object to send the file
      const formData = new FormData();
      formData.append('file', file);
      
      // Add any additional data needed for the upload
      if (user && user.id) {
        formData.append('userId', user.id);
      }
      
      if (currentWorker) {
        formData.append('workerId', currentWorker);
      }
      
      // Make the API call to upload the file
      const response = await fetch(`http://${currentWorkerData?.ip}:${currentWorkerData?.port}/upload`, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('File upload failed');
      }
      
      const result = await response.json();
      console.log('File uploaded successfully:', result);
      
      // You can update the file reference or do additional processing here
      setSelectedFileName(result.fileName || file.name);
      
      return result;
    } catch (error) {
      console.error('Error uploading file:', error);
      // Handle the error appropriately
      return null;
    }
  };
  
  // Update sendMessage to use the file upload function
  const sendMessage = useCallback(async () => {
    if (user.messages_left >= 0) {
      dispatch(CALCMESSAGE());
      
      // Handle file upload if a file is selected
      let uploadedFileInfo = null;
      if (selectedFile) {
        uploadedFileInfo = await uploadFile(selectedFile);
        if (!uploadedFileInfo && selectedFile) {
          // Handle upload failure if needed
          console.error('Failed to upload file, continuing with message only');
        }
      }
      
      if (isExtensionRun) {
        if (userInput.trim() !== "") {
          // Prevent sending blank messages
          if (!chatSession) {
            chatSessionService.create(
              currentWorker,
              currentWorkerVS,
              userInput,
              selectedFile?.name,
              selectedFile,
              user
            );
          } else {
            messagingService.sendMessageToCoworker(
              "command",
              "chat.messages.add",
              {
                content: userInput,
                role: "user",
                file: selectedFile,
                fileName: selectedFile?.name,
                workerId: currentWorker, // Always send current worker
                team: currentTeamData, // Will be null for regular workers, has value for teams
              }
            );
          }
          // setUserInput(""); // Clear the input field after sending the message
          setUserInputDisplay("");
          setRows(1);
          setSelectedFile(null);
        }
      } else {
        if (userInput.trim() === "") {
          return; // Prevent sending blank messages
        }

        const newData = {
          type: "command",
          command: "process.new_message",
          data: {
            role: "user",
            content: userInput,
            workerId: currentWorker, // Always send current worker
            team: currentTeamData, // Will be null for regular workers, has value for teams
          },
        };

        if (selectedFile) {
          setSelectedFileName(selectedFile.name)
          newData.data.fileName = selectedFile.name
          // Convert the file to a base64-encoded string using FileReader
          const base64Data = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(selectedFile);
          });
          setSelectedFile(base64Data)
          newData.data.file = base64Data;
        }

        if (selectSession && selectSession.id !== "tempID") {
          webSocket.sendMessage(newData);
          dispatch(ADDMESSAGE(newData.data));
          dispatch(CALCMESSAGE())
          setUserInput(""); // Clear the input field after sending the message
          setUserInputDisplay("");
          setSelectedFile(null);
        }

        if (!selectSession) {
          if (webSocket) {
            webSocket.finish("session changed");
          }
          const requestData = {
            name: "New Chat",
            user: user,
            worker: currentWorker,
            workerIP: currentWorkerData?.ip,
            workerPort: currentWorkerData?.port,
            content: userInput,
            team: currentTeamData, // Will be null for regular workers, has value for teams
          };
          let tempSession = {
            id: "tempID",
            name: "New Chat",
            worker: 1,
            user: 1,
            messages: [
              {
                role: "user",
                content: userInput,
                fileName: selectedFile?.name,
              },
            ],
          };
          setUserInputDisplay("");
          dispatch(CREATESESSION(requestData));
          dispatch(SETSELECTSESSION(tempSession));
        }
      }
    } else {
      dispatch(HANDLEWAERNINGMODAL());
    }
  }, [userInput, selectedFile, webSocket, user?.messages_left]);

  // Check for the 'Enter' key and send the message
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault()
      
      setRows(1)
      sendMessage();
      // setIsResponding(true)
    }
  };

  return (
    <div
      className={
        isExtension ? "chat-input-section" : "chat-input-section_fullPage"
      }
    >
      <div className="input-area">
        <label className="send-icon-label" htmlFor="fileInput">
          <FontAwesomeIcon
            icon={faPaperclip}
            id="uploadIcon"
            alt="Upload"
            className="upload-icon"
          />
        </label>
        <input
          type="file"
          id="fileInput"
          accept=".pdf, .doc, .docx, .txt"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        <textarea
          id="userInput"
          type="text"
          rows={rows}
          placeholder="Ask me anything..."
          value={userInputDiaplay}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          style={{ overflow: "auto", resize: "none" }}
          ref={adjustRows}
        />

        <label className="send-icon-label">
          <FontAwesomeIcon
            icon={faRedo}
            id="redo"
            alt="redo"
            className="send-icon"
            type="file"
          />
        </label>
        <label className="send-icon-label">
          <FontAwesomeIcon
            icon={isResponding ? faPause : faPaperPlane}
            id="sendMsg"
            alt="Send"
            className="send-icon"
            onClick={isResponding ? handlePauseResponse : handleSendMessage}
            type="file"
          />
        </label>
      </div>
      <div id="fileInfo" style={{ fontSize: "small", padding: "0 15px" }}>
        {selectedFile && (
          // <div>
          //   Selected File: {selectedFile.name} ({selectedFile.size} bytes)
          // </div>
          <File file={selectedFile.name} />
        )}
      </div>
    </div>
  );
};

export default ChatUserInput;
