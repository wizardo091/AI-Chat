import getAccessToken from "./authService";
import axios from "axios";

const createAxiosInstance = async (baseURL) => {
  let newAccessToken = await getAccessToken();
  return axios.create({
    baseURL: baseURL,
    headers: {
      Authorization: `Bearer ${newAccessToken}`,
      "Content-Type": "application/json",
    },
  });
};

export default createAxiosInstance;
