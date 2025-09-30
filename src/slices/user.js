import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import userService from "../services/fullServices/userService";
import reactAppStateService from "../services/extensionServices/ReactAppStateService";
import extensionUserService from "../services/extensionServices/UserService";

const isExtensionRun = process.env.REACT_APP_RUN === "extension";

const initialState = {
  user: null,
  mode: "fullPage",
  run: "",
  warningModal: false,
  userModal: false,
  browseModal: false,
  pinnedWorkers: [],
  pinnedTeams: [],
};

export const RETRIEVEUSER = createAsyncThunk("user/retrieve", async () => {
  if (isExtensionRun) {
    extensionUserService.user();
  } else {
    const res = await userService.user();
    return {
      user: res,
    };
  }
});

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    SETUSER: (state, action) => {
      state.user = action.payload;
    },
    SETUSERMODA: (state, action) => {
      state.userModal = action.payload;
    },
    SETMODE: (state, action) => {
      state.mode = action.payload;
    },
    SETRUN: (state, action) => {
      state.run = action.payload;
    },
    CALCMESSAGE: (state, action) => {
      if (state.user.messages_left > 0) {
        state.user.messages_left--;
      } else state.user.messages_left = 0;
    },
    HANDLEWAERNINGMODAL: (state, action) => {
      state.warningModal = !state.warningModal;
    },
    HANDLEUSERMODAL: (state, action) => {
      state.userModal = !state.userModal;
    },
    HANDLEBROWSEMODAL: (state, action) => {
      state.browseModal = !state.browseModal;
    },
    TOGGLEPINNEDWORKER: (state, action) => {
      const workerId = action.payload;
      if (state.pinnedWorkers.includes(workerId)) {
        state.pinnedWorkers = state.pinnedWorkers.filter(id => id !== workerId);
      } else {
        state.pinnedWorkers = [...state.pinnedWorkers, workerId];
      }
    },
    TOGGLEPINNEDTEAM: (state, action) => {
      const teamId = action.payload;
      if (state.pinnedTeams.includes(teamId)) {
        state.pinnedTeams = state.pinnedTeams.filter(id => id !== teamId);
      } else {
        state.pinnedTeams = [...state.pinnedTeams, teamId];
      }
    },
    SETPINNEDWORKERS: (state, action) => {
      state.pinnedWorkers = action.payload;
    },
    SETPINNEDTEAMS: (state, action) => {
      state.pinnedTeams = action.payload;
    },
    SELECTTEAM: (state, action) => {
      // This action will be used to select a team and clear worker selection
      // The actual team selection logic will be handled in the worker slice
      // This is just a placeholder to maintain consistency
    },
  },
  extraReducers: (builder) => {
    builder.addCase(RETRIEVEUSER.fulfilled, (state, action) => {
      return {
        ...state,
        ...action.payload,
      };
    })
    .addCase(RETRIEVEUSER.rejected, (state, action) => {
      return {
        ...state,
        userModal: true
      }
    })
  },
});

export const {
  SETUSER,
  SETMODE,
  SETRUN,
  CALCMESSAGE,
  HANDLEWAERNINGMODAL,
  HANDLEUSERMODAL,
  HANDLEBROWSEMODAL,
  SETUSERMODA,
  TOGGLEPINNEDWORKER,
  TOGGLEPINNEDTEAM,
  SETPINNEDWORKERS,
  SETPINNEDTEAMS,
  SELECTTEAM,
} = userSlice.actions;

export const subscribeUser = () => (dispatch) => {
  if (isExtensionRun) {
    reactAppStateService.user$$.subscribe((user) => {
      dispatch(SETUSER(user));
    });
    reactAppStateService.userModal$$.subscribe((status) => {
      dispatch(SETUSERMODA(status));
    });
  }
};

const { reducer } = userSlice;
export default reducer;
