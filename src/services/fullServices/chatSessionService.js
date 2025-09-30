import { makeAuthorizedRequest } from "./http";
import getAccessToken from "../../utils/authService";
import API_CONFIG from "../../config/apiConfig";

const AUTOPPIA_BACKEND_URL = API_CONFIG.AUTOPPIA_BACKEND_URL;
const AUTOPPIA_DASHBOARD_URL = API_CONFIG.AUTOPPIA_DASHBOARD_URL;
const AUTOPPIA_COWORKER_URL = API_CONFIG.AUTOPPIA_COWORKER_URL;

export class ChatSessionService {
  CHAT_SESSION_ENDPOINT = AUTOPPIA_COWORKER_URL + "/chat/sessions/";
  UPLOAD_ENDPOINT = AUTOPPIA_COWORKER_URL + "/chat/upload/";

  async list() {
    let accessToken = await getAccessToken();
    return makeAuthorizedRequest(
      this.CHAT_SESSION_ENDPOINT,
      accessToken,
      null,
      "GET"
    )
      .then((response) => {
        if (response && response.status === 200) {
          // tempChatSessions = response.json();
          return response.json();
        } else {
          throw new Error(
            "Failed to fetch chat sessions, status: " + response.status
          );
        }
      })
      .catch((error) => {
        // if (error.status === 401) {
        //   sendMessageToContent({
        //     command: "redirect.login",
        //   });
        // }
        console.error("Request failed:", error);
        throw error; // or return [];
      });
  }

  async retrieve(sessionId) {
    const requestData = { chat_session_id: sessionId };
    let accessToken = await getAccessToken();
    return makeAuthorizedRequest(
      this.CHAT_SESSION_ENDPOINT + `${sessionId}/`,
      accessToken,
      null,
      "GET"
    )
      .then((response) => {
        if (response && response.status === 200) {
          // Here, return the promise from response.json()
          return response.json();
        } else {
          // Handle non-200 responses, maybe throw an error or return a default value
          throw new Error(
            "Failed to fetch chat sessions, status: " + response.status
          );
        }
      })
      .catch((error) => {
        console.error("Request failed:", error);
        // Optionally, rethrow the error or handle it by returning a default value
        throw error; // or return [];
      });
  }

  async create(data) {
    const requestUrl = this.CHAT_SESSION_ENDPOINT; // URL for creating a new chat session
    // const requestData = chatSession;
    let accessToken = await getAccessToken();

    return makeAuthorizedRequest(requestUrl, accessToken, data, "POST")
      .then((response) => response.json())
      .then((data) => {
        if (data) {
          return data;
        } else {
          throw new Error(
            "Failed to create chat session, status: " + data.status
          );
        }
      })
      .catch((error) => {
        console.error("Create command failed:", error);
        throw error;
      });
  }

  async update(message) {
    let id = message.chatSessionId;
    let accessToken = await getAccessToken();
    const requestData = message.name;
    const requestUrl = this.CHAT_SESSION_ENDPOINT + `${id}/`;
    return makeAuthorizedRequest(requestUrl, accessToken, requestData, "POST")
      .then((response) => {
        if (response && response.status === 200) {
          return id;
        } else {
          throw new Error(
            "Failed to update chat session, status: " + response.status
          );
        }
      })
      .catch((error) => {
        console.error("Update command failed:", error);
        throw error;
      });
  }

  async delete(id) {
    let accessToken = await getAccessToken();

    return makeAuthorizedRequest(
      this.CHAT_SESSION_ENDPOINT + `${id}/`,
      accessToken,
      null,
      "DELETE"
    )
      .then((response) => {
        if (response && response.status === 200) {
          // Here, return the promise from response.json()
          return id;
        } else {
          // Handle non-200 responses, maybe throw an error or return a default value
          throw new Error(
            "Failed to fetch chat sessions, status: " + response.status
          );
        }
      })
      .catch((error) => {
        console.error("Request failed:", error);
        // Optionally, rethrow the error or handle it by returning a default value
        throw error; // or return [];
      });
  }
}

const chatSessionService = new ChatSessionService();
export default chatSessionService;
