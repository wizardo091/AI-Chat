import { BehaviorSubject } from "rxjs";

export class ReactAppStateService {
  // Individual BehaviorSubjects for each attribute
  chatSessions$$ = new BehaviorSubject([]);
  workers$$ = new BehaviorSubject([]);
  selectedChatSession$$ = new BehaviorSubject(null);
  user$$ = new BehaviorSubject(null);
  accessToken$$ = new BehaviorSubject(null);
  isConnected$$ = new BehaviorSubject(false);
  chatSessionModal$$ = new BehaviorSubject(false);
  workerModal$$ = new BehaviorSubject(false);
  userModal$$ = new BehaviorSubject(false);

  resetSelectedChatSession() {
    this.selectedChatSession$$.next(null); // Reset the selectedChatSession BehaviorSubject to null
  }

  handleCommand(data) {
    this.chatSessions$$.next(data.chatSessions);
    this.workers$$.next(data.workers);

    this.selectedChatSession$$.next(
      data.selectedChatSession ? { ...data.selectedChatSession } : null
    );
    this.user$$.next(data.user);
    this.accessToken$$.next(data.accessToken);
    this.isConnected$$.next(data.isConnected);
    this.chatSessionModal$$.next(data.chatSessionModal);
    this.workerModal$$.next(data.workerModal);
    this.userModal$$.next(data.userModal);
  }
}

const reactAppStateService = new ReactAppStateService();
export default reactAppStateService;
