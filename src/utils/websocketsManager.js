import getAccessToken from "./authService";
import API_CONFIG from "../config/apiConfig";

const AUTOPPIA_BACKEND_URL = API_CONFIG.AUTOPPIA_BACKEND_URL;
const AUTOPPIA_DASHBOARD_URL = API_CONFIG.AUTOPPIA_DASHBOARD_URL;
const AUTOPPIA_COWORKER_URL = API_CONFIG.AUTOPPIA_COWORKER_URL;

const WS_URL = API_CONFIG.WEBSOCKET_URL;

class WebsocketsManager {
  ws = null;

  constructor(chatSession) {
    this.chatSession = chatSession;
  }

  async start(
    onOpenCallback = null,
    onCloseCallback = null,
    onMessageCallback = null
  ) {
    const chatSessionId = this.chatSession.id;

    return new Promise(async (resolve, reject) => {
      try {
        const accessToken = await getAccessToken();
        console.log("Starting WebSocket communication");

        const url = new URL(WS_URL);
        url.searchParams.set("accessToken", accessToken);
        url.searchParams.set("chatSessionId", chatSessionId);
        url.searchParams.set("worker", chatSessionId);

        this.ws = new WebSocket(url.href);

        // Websockets events
        this.ws.addEventListener("open", (event) => {
          this.handleOpen(event);
          if (onOpenCallback) {
            onOpenCallback();
          }
          resolve();
        });

        this.ws.addEventListener("close", (event) => {
          this.handleClose(event);
          if (onCloseCallback) {
            onCloseCallback();
          }
          reject(new Error("WebSocket connection closed"));
        });

        this.ws.addEventListener("message", (event) => {
          const message = JSON.parse(event.data);
          console.log("WebSocket message received:", message);
          if (onMessageCallback) {
            // Process message immediately using requestAnimationFrame for better performance
            requestAnimationFrame(() => {
              onMessageCallback(message.data);
            });
          }
        });

        this.ws.addEventListener("error", (event) => {
          console.error("WebSocket error:", event);
          reject(new Error("WebSocket error"));
        });
      } catch (error) {
        console.error("Failed to start WebSocket:", error);
        reject(error);
      }
    });
  }

  handleOpen(event) {
    console.log("WebSocket connection established:", event);
  }

  handleClose(event) {
    console.log(`WebSocket connection closed: ${event.code} - ${event.reason}`);
    // Reset the WebSocket instance
    this.ws = null;
  }

  sendMessage(message) {
    if (this.ws) {
      try {
        this.ws.send(JSON.stringify(message));
      } catch (error) {
        console.error("Failed to send message:", error);
      }
    }
  }

  finish(reason = "Done Chatting") {
    if (this.ws) {
      try {
        this.ws.close(1000, reason);
      } catch (error) {
        console.error("Failed to close WebSocket:", error);
      }
    }
  }

  checkWebSocketConnection() {
    switch (this.ws.readyState) {
      case WebSocket.CONNECTING:
        console.log("WebSocket is connecting");
        break;
      case WebSocket.OPEN:
        console.log("WebSocket is connected");
        // Do something with the open connection
        break;
      case WebSocket.CLOSING:
        console.log("WebSocket is closing");
        break;
      case WebSocket.CLOSED:
        console.log("WebSocket is not connected");
        break;
      default:
        console.log("WebSocket state is unknown");
        break;
    }
  }

  isConnected() {
    return this.ws && this.ws.readyState === WebSocket.OPEN;
  }
}

export default WebsocketsManager;