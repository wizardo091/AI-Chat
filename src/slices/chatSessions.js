import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import fullChatService from "../services/fullServices/chatSessionService";
import WebsocketsManager from "../utils/websocketsManager";
import extensionChatService from "../services/extensionServices/ChatSessionService";
import reactAppStateService from "../services/extensionServices/ReactAppStateService";
import { fas } from "@fortawesome/free-solid-svg-icons";

const isExtensionRun = process.env.REACT_APP_RUN === "extension";
// const isExtensionRun = useSelector((state) => state.user.mode) === "extension";

const initialState = {
  chatSessions: [],
  selectSession: null,
  webSocket: null,
  isConnect: false,
  showSpinner: false,
  chatSessionModal: false,
  userMessage: ""
};

export const RETRIEVESESSIONS = createAsyncThunk(
  "chatSessions/retrieve",
  async () => {
    if (isExtensionRun) {
      extensionChatService.list();
    } else {
      const res = await fullChatService.list();
      return {
        chatSessions: res,
      };
    }
  }
);

export const SELECTSESSION = createAsyncThunk(
  "chatSessions/select",
  async (id) => {
    if (isExtensionRun) {
      extensionChatService.changeSelectedSession(id);
    } else {
      const res = await fullChatService.retrieve(id);
      return {
        selectSession: res,
      };
    }
  }
);

export const CREATESESSION = createAsyncThunk(
  "chatSessions/create",
  async (data) => {
    const res = await fullChatService.create(data);

    return {
      ...data,
      ...res,
      messages: [],
    };
  }
);

export const UPDATESESSION = createAsyncThunk(
  "chatSessions/update",
  async ({ id, data }) => {
    if (isExtensionRun) {
      extensionChatService.update(id, data);
    } else {
      let msg = {
        chatSessionId: id,
        name: data,
      };
      const res = await fullChatService.update(msg);
      return { id, data };
    }
  }
);

export const DELETESESSION = createAsyncThunk(
  "chatSessions/delete",
  async (id) => {
    if (isExtensionRun) {
      extensionChatService.delete(id);
    } else {
      const res = await fullChatService.delete(id);
      return id;
    }
  }
);

const handleCreateSessionFulfilled = (state, action) => {
  const manager = new WebsocketsManager(action.payload);

  return {
    ...state,
    chatSessions: [...state.chatSessions, action.payload],
    selectSession: action.payload,
    webSocket: manager,
  };
};

const chatSessionSlice = createSlice({
  name: "chatSession",
  initialState,
  reducers: {
    INITIALSESSION: (state, action) => {
      state.selectSession = action.payload;
      if (isExtensionRun) {
        reactAppStateService.resetSelectedChatSession();
      }
    },
    SETCHATSESSIONS: (state, action) => {
      state.chatSessions = action.payload;
      state.showSpinner = false;
    },
    SETSELECTSESSION: (state, action) => {
      state.selectSession = action.payload;
      state.showSpinner = false;
    },
    SETISCONNECTED: (state, action) => {
      state.isConnect = action.payload;
    },
    SETCHATSESSIONMODAL: (state, action) => {
      state.chatSessionModal = action.payload;
    },
    ADDMESSAGE: (state, action) => {
      console.log("ADDMESSAGE=================>", action.payload);
      let newMsg = { ...action.payload, new: true };
      state.selectSession.messages.push(newMsg);
    },
    ISCONNECTED: (state, action) => {
      state.isConnect = action.payload;
    },
    ISDISCONNECTED: (state, action) => {
      state.isConnect = action.payload;
    },
    HANDLECOMMAND: (state, action) => {
      const { chatSessions, selectedChatSession, isConnected } = action.payload;
      state.chatSessions = chatSessions;
      state.slelectSession = selectedChatSession;
      state.isConnect = isConnected;
      state.webSocket = null;
    },
    SETSHOWSPINNER: (state, action) => {
      state.showSpinner = true;
    },
    HANDLECHATSESSIONMODAL: (state, action) => {
      state.chatSessionModal = !state.chatSessionModal;
    },
    SETUSERMESSAGE: (state, action) => {
      state.userMessage = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(RETRIEVESESSIONS.fulfilled, (state, action) => {
        return {
          ...state,
          ...action.payload,
        };
      })
      .addCase(RETRIEVESESSIONS.rejected, (state, action) => {
        return {
          ...state,
          chatSessionModal: true,
        };
      })
      .addCase(CREATESESSION.fulfilled, handleCreateSessionFulfilled)
      .addCase(SELECTSESSION.fulfilled, (state, action) => {
        if (!isExtensionRun) {
          const manager = new WebsocketsManager(action.payload.selectSession);
          return {
            ...state,
            ...action.payload,
            webSocket: manager,
            showSpinner: false,
          };
        }
      })
      .addCase(UPDATESESSION.fulfilled, (state, action) => {
        if (!isExtensionRun) {
          let index = state.chatSessions.findIndex(
            (item) => item.id === action.payload.id
          );
          state.chatSessions[index].name = action.payload.data;
        }
      })
      .addCase(DELETESESSION.fulfilled, (state, action) => {
        if (!isExtensionRun) {
          let index = state.chatSessions.findIndex(
            (item) => item.id === action.payload
          );
          state.chatSessions.splice(index, 1);
          state.showSpinner = false;
        }
      });
  },
});

export const {
  INITIALSESSION,
  ADDMESSAGE,
  ISCONNECTED,
  ISDISCONNECTED,
  HANDLECOMMAND,
  SETCHATSESSIONS,
  SETSELECTSESSION,
  SETISCONNECTED,
  SETSHOWSPINNER,
  HANDLECHATSESSIONMODAL,
  SETCHATSESSIONMODAL,
  SETUSERMESSAGE
} = chatSessionSlice.actions;

// Subscribe to the observables and dispatch actions
export const subscribeToObservables = () => (dispatch) => {
  if (isExtensionRun) {
    reactAppStateService.chatSessions$$.subscribe((chatSessions) => {
      dispatch(SETCHATSESSIONS(chatSessions));
    });
    reactAppStateService.selectedChatSession$$.subscribe((selectSession) => {
      if (selectSession !== null) {
        dispatch(SETSELECTSESSION(selectSession));
      } else {
        dispatch(INITIALSESSION(null));
      }
    });
    reactAppStateService.isConnected$$.subscribe((status) => {
      dispatch(SETISCONNECTED(status));
    });
    reactAppStateService.chatSessionModal$$.subscribe((status) => {
      dispatch(SETCHATSESSIONMODAL(status));
    });
  }
};

const { reducer } = chatSessionSlice;
export default reducer;
