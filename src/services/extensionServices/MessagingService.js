import { BehaviorSubject } from "rxjs";
import chatSessionService from "./ReactAppStateService";
// import extensionReduxStore from "";

export class MessagingService {
  static SELF = "autoppia-react-app";

  static SOURCES = {
    AUTOPPIA_CONTENT: "autoppia-content",
    AUTOPPIA_BACKGROUND: "autoppia-background",
    AUTOPPIA_COWORKER: "autoppia-coworker",
  };

  static TARGET = {
    AUTOPPIA_CONTENT: "autoppia-content",
    AUTOPPIA_BACKGROUND: "autoppia-background",
    AUTOPPIA_COWORKER: "autoppia-coworker",
  };

  static MESSAGE_TYPE = {
    COMMAND: "command",
    ACTION: "action",
  };

  extensionMessages$$ = new BehaviorSubject([null]);

  // extensionMessage!: IExtensionMessage;
  constructor() {
    this.initializeWindowMessagesListener();
  }

  initializeWindowMessagesListener() {
    // Listen for messages from the content script
    window.addEventListener("message", this.handleMessage);
  }

  handleMessage(event) {
    if (event.source !== window) {
      return;
    }
    const message = event.data;

    // Only accept messages that we know are ours
    if (
      typeof message === "object" &&
      (message.source === MessagingService.SOURCES.AUTOPPIA_CONTENT ||
        message.source === MessagingService.SOURCES.AUTOPPIA_BACKGROUND ||
        message.source === MessagingService.SOURCES.AUTOPPIA_COWORKER)
    ) {
      console.log("React App/MessagingService", "handleMessage", message);

      //Handle Requests
      if (
        message.type === MessagingService.MESSAGE_TYPE.COMMAND &&
        message.command === "reactState.update"
      ) {
        chatSessionService.handleCommand(message.data);
      }
    }
  }

  registerMessage(extensionMessage) {
    const extensionMessages = this.extensionMessages$$.getValue();
    this.extensionMessages$$.next([...extensionMessages, extensionMessage]);
  }

  sendMessageToCoworker(type, command, data) {
    let target = MessagingService.TARGET.AUTOPPIA_COWORKER;
    this.sendMessage(target, type, command, data);
  }

  sendMessage(target, type, command, data = null) {
    let extensionMessage = {
      // source: MessagingService.SELF,
      target: target,
      type: type,
      command: command,
      data: data,
    };
    console.log("React App/MessagingService", "sendMessage", extensionMessage);

    if (data && data.file) {
      const file = data.file;

      // Convert the file to a base64-encoded string using FileReader
      const reader = new FileReader();
      reader.onloadend = function () {
        const base64Data = reader.result;

        const newData = {
          ...data,
          file: base64Data,
        };

        extensionMessage.data = newData; // Update the message data
        window.postMessage(
          { source: MessagingService.SELF, data: extensionMessage },
          "*"
        );
      };

      reader.readAsDataURL(file);
    } else {
      window.postMessage(
        { source: MessagingService.SELF, data: extensionMessage },
        "*"
      );
    }
  }

  get extensionMessages$() {
    return this.extensionMessages$$.asObservable();
  }
}

const messagingService = new MessagingService();
export default messagingService;
