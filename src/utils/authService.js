import Cookies from "js-cookie";

const AUTOPPIA_BACKEND_URL = process.env.REACT_APP_AUTOPPIA_BACKEND_URL;
const AUTOPPIA_DASHBOARD_URL = process.env.REACT_APP_AUTOPPIA_DASHBOARD_URL;

async function makeRequest(url, data = null, method = "GET") {
  const headers = {
    "Content-Type": "application/json",
  };

  const config = {
    method: method,
    headers: headers,
    body: data ? JSON.stringify(data) : null,
  };
  try {
    const response = await fetch(url, config);
    return response;
  } catch (error) {
    console.error("Error making authorized command:", error);
  }
}

const getNewAccessToken = async (refreshToken) => {
  try {
    const response = await makeRequest(
      AUTOPPIA_BACKEND_URL + "/auth/login/jwt/refresh",
      { refresh: refreshToken },
      "POST"
    );

    if (!response.ok) {
      throw new Error("Failed to refresh access token");
    }

    const data = await response.json();
    const expirationInHours = 1;

    const expirationDate = new Date();
    expirationDate.setTime(
      expirationDate.getTime() + expirationInHours * 60 * 1000
    );

    Cookies.set("access_token", data.access, { expires: expirationDate });
    return data.access;
    // Update the access token cookie here if needed
  } catch (error) {
    console.error("Refresh token request failed:", error);
    // Optionally, rethrow the error or handle it by returning a default value
    throw error; // or return [];
  }
};

const getAccessToken = async (baseURL) => {
  let accessToken = Cookies.get("access_token");
  let refreshToken = Cookies.get("refresh_token");
  return "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU5MjU5NjIxLCJpYXQiOjE3NTkxNzMyMjEsImp0aSI6IjZmNzM1NGM1MmE0OTRiZWY4NDA4ZGRiZjRjN2M1MWQ4IiwidXNlcklkIjo2NiwiZW1haWwiOiJ3ZWJzdGFyMDEwNEBnbWFpbC5jb20ifQ.61He5j5hF9ps0dyRfzMZacA6CQtjt9pV9o38imWOljw";
  let newAccessToken = accessToken;

  if (!newAccessToken) {
    if (!refreshToken) {
      window.location.href = AUTOPPIA_BACKEND_URL + "/auth/login/jwt";
    }
    newAccessToken = await getNewAccessToken(refreshToken);
  }

  return newAccessToken;
};

export default getAccessToken;
