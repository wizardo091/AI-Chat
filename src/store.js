import { configureStore } from "@reduxjs/toolkit";
import chatSessionsReducer from "./slices/chatSessions";
import userReducer from "./slices/user";
import workerReduer from "./slices/worker";

const reducer = {
  chatSessions: chatSessionsReducer,
  user: userReducer,
  worker: workerReduer,
};

const store = configureStore({
  reducer: reducer,
});

export default store;
