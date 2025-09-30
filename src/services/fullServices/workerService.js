import { makeAuthorizedRequest, makeRequest } from "./http";
import getAccessToken from "../../utils/authService";
import API_CONFIG from "../../config/apiConfig";

const AUTOPPIA_BACKEND_URL = API_CONFIG.AUTOPPIA_BACKEND_URL;
const AUTOPPIA_DASHBOARD_URL = API_CONFIG.AUTOPPIA_DASHBOARD_URL;
const AUTOPPIA_COWORKER_URL = API_CONFIG.AUTOPPIA_COWORKER_URL;

export class WorkerService {
  WORKER_ENDPOINT = AUTOPPIA_BACKEND_URL + "/workers-config/workers";
  TEAM_ENDPOINT = AUTOPPIA_BACKEND_URL + "/teams";

  async workers() {
    let accessToken = await getAccessToken();

    // return this.getAccessToken().then((accessToken) => {
    return makeAuthorizedRequest(this.WORKER_ENDPOINT, accessToken, null, "GET")
      .then((response) => {
        if (response && response.status === 200) {
          return response.json();
        } else {
          throw new Error(
            "Failed to fetch chat sessions, status: " + response.status
          );
        }
      })
      .catch((error) => {
        console.error("Request failed:", error);
        throw error; // or return [];
      });
    // });
  }

  async teams() {
    let accessToken = await getAccessToken();

    // return this.getAccessToken().then((accessToken) => {
    return makeAuthorizedRequest(this.TEAM_ENDPOINT, accessToken, null, "GET")
      .then((response) => {
        if (response && response.status === 200) {
          return response.json();
        } else {
          console.error("Teams request failed with status:", response?.status);
          throw new Error(
            "Failed to fetch teams, status: " + response?.status
          );
        }
      })
      .catch((error) => {
        console.error("Teams request failed:", error);
        throw error; // or return [];
      });
    // });
  }
}

const workerService = new WorkerService();
export default workerService;
