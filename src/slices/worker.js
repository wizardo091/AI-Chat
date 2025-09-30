import { createSlice, createAsyncThunk, current } from "@reduxjs/toolkit";
import workerService from "../services/fullServices/workerService";
import reactAppStateService from "../services/extensionServices/ReactAppStateService";
import extensionWorkerService from "../services/extensionServices/WorkerService";

const isExtensionRun = process.env.REACT_APP_RUN === "extension";

const initialState = {
  workers: [],
  currentWorker: null,
  workerModal: false,
  teams: [],
  currentTeam: null
};

export const LISTWORKERS = createAsyncThunk("worker/list", async () => {
  if (isExtensionRun) {
    extensionWorkerService.workers();
  } else {
    const res = await workerService.workers();
    const filteredWorkers = res.filter(worker => worker.state === "Completed");
    
    // Keep all workers including manager worker in the state
    // The UI components will filter out the manager worker for display
    return {
      workers: filteredWorkers, // Include manager worker in the list
      currentWorker: filteredWorkers.length > 0 ? filteredWorkers[0]?.id : null,
    };
  }
});

export const LISTTEAMS = createAsyncThunk("worker/listTeams", async () => {
  if (isExtensionRun) {
    extensionWorkerService.teams();
  } else {
    try {
      const res = await workerService.teams();
      return {
        teams: res,
        currentTeam: null
      };
    } catch (error) {
      console.error("Error fetching teams:", error);
      throw error;
    }
  }
});

const workerSlice = createSlice({
  name: "worker",
  initialState,
  reducers: {
    SETWORKER: (state, action) => {
      state.currentWorker = action.payload;
      // Clear team selection when a regular worker is selected
      state.currentTeam = null;
      // Note: The worker will be automatically pinned in the component
      // by dispatching TOGGLEPINNEDWORKER if not already pinned
    },
    SETMANAGERWORKER: (state, action) => {
      state.currentWorker = action.payload;
      // Don't clear team selection when manager worker is set
      // This allows both manager worker and team to be selected
    },
    SETWORKERS: (state, action) => {
      state.workers = action.payload;
      if (Array.isArray(state.workers) && state.workers.length > 0) {
        const tempWorkers = [...state.workers];
        state.currentWorker =
          state.currentWorker ||
          tempWorkers[tempWorkers.length - 1]?.id ||
          null;
      }
    },
    SETTEAM: (state, action) => {
      state.currentTeam = action.payload;
      // When a team is selected, set currentWorker to manager worker ID
      // We need to find the manager worker ID from the original workers list
      // For now, we'll handle this in the component that calls SETTEAM
    },
    SETTEAMS: (state, action) => {
      state.teams = action.payload;
    },
    SETWORKERMODAL: (state, action) => {
      state.workerModal = action.payload;
    },
    HANDLEWORKERMODAL: (state, action) => {
      state.workerModal = !state.workerModal;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(LISTWORKERS.fulfilled, (state, action) => {
      const filteredWorkers = action.payload.workers.filter(worker => worker.state === "Completed");
      
      return {
        ...state,
        workers: filteredWorkers, // Keep all workers including manager
        currentWorker: filteredWorkers.length > 0 ? filteredWorkers[0]?.id : null,
        workerModal: filteredWorkers.length === 0 ? true : state.workerModal
      };
    })
    .addCase(LISTWORKERS.rejected, (state, action) => {
      return {
        ...state,
        workerModal: true
      }
    })
    .addCase(LISTTEAMS.fulfilled, (state, action) => {
      return {
        ...state,
        teams: action.payload.teams,
        currentTeam: action.payload.currentTeam
      }
    })
    .addCase(LISTTEAMS.rejected, (state, action) => {
      return {
        ...state,
        teams: [],
        currentTeam: null
      }
    })
  },
});

export const { SETWORKER, SETWORKERS, HANDLEWORKERMODAL, SETWORKERMODAL, SETTEAM, SETTEAMS, SETMANAGERWORKER } =
  workerSlice.actions;

export const subscribeWorkers = () => (dispatch) => {
  if (isExtensionRun) {
    reactAppStateService.workers$$.subscribe((workers) => {
      dispatch(SETWORKERS(workers));
    });
    reactAppStateService.workerModal$$.subscribe((status) => {
      dispatch(SETWORKERMODAL(status));
    });
  }
};

const { reducer } = workerSlice;
export default reducer;
