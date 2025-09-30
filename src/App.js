import "./App.css";
import ChatComponent from "./chat/ChatComponent";
import TestToolCallsPage from "./chat/TestToolCallsPage";
import React, { useRef, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ShadowRootComponent from "./chat/ShadowRootComponent";
import { RETRIEVEUSER } from "./slices/user";
import { LISTWORKERS, LISTTEAMS, SETWORKER } from "./slices/worker";
import { RETRIEVESESSIONS } from "./slices/chatSessions";
import { subscribeToObservables } from "./slices/chatSessions";
import { subscribeUser, SETMODE, SETRUN } from "./slices/user";
import { subscribeWorkers } from "./slices/worker";
import reactAppStateService from "../src/services/extensionServices/ReactAppStateService";

function App() {
  const appRef = useRef(null);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);
  const isExtensionRun = process.env.REACT_APP_RUN === "extension";
  const [showTestPage, setShowTestPage] = useState(false);
  const [workerIdFromUrl, setWorkerIdFromUrl] = useState(null);

  useEffect(() => {
    dispatch(subscribeToObservables());
    dispatch(subscribeUser());
    dispatch(subscribeWorkers());
    dispatch(RETRIEVEUSER());
    dispatch(LISTWORKERS());
    dispatch(LISTTEAMS());
    dispatch(RETRIEVESESSIONS());
    dispatch(SETMODE(process.env.REACT_APP_MODE));
    dispatch(SETRUN(process.env.REACT_APP_RUN));

    // Check URL for test page parameter
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('test') === 'toolcalls') {
      setShowTestPage(true);
    }

    // Extract worker ID from URL path
    const pathSegments = window.location.pathname.split('/');
    const lastSegment = pathSegments[pathSegments.length - 1];
    
    // Check if the last segment is a valid worker ID (numeric)
    if (lastSegment && !isNaN(lastSegment) && lastSegment !== '') {
      const workerId = parseInt(lastSegment);
      setWorkerIdFromUrl(workerId);
      console.log(`🔗 Worker ID ${workerId} extracted from URL: ${window.location.href}`);
    }
  }, [reactAppStateService, dispatch]);

  const isExtension = useSelector((state) => state.user.mode) === "extension";

  // Check if the environment is production to load shadow root or not
  const isProduction = process.env.NODE_ENV === "production";

  // Toggle test page function
  const toggleTestPage = () => {
    setShowTestPage(!showTestPage);
  };

  return (
    <div className="App">
      {showTestPage ? (
        <div>
          <button 
            onClick={toggleTestPage}
            style={{
              position: 'fixed',
              top: '10px',
              right: '10px',
              zIndex: 1000,
              padding: '8px 12px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Back to Chat
          </button>
          <TestToolCallsPage />
        </div>
      ) : isProduction && isExtensionRun ? (
        <ShadowRootComponent>
          <div>
            <button 
              onClick={toggleTestPage}
              style={{
                position: 'fixed',
                top: '10px',
                right: '10px',
                zIndex: 1000,
                padding: '8px 12px',
                backgroundColor: '#2196F3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Test Tool Calls UI
            </button>
            <ChatComponent appRef={appRef} workerIdFromUrl={workerIdFromUrl} />
          </div>
        </ShadowRootComponent>
      ) : (
        <>
          <button 
            onClick={toggleTestPage}
            style={{
              position: 'fixed',
              top: '10px',
              right: '10px',
              zIndex: 1000,
              padding: '8px 12px',
              backgroundColor: '#2196F3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Test Tool Calls UI
          </button>
          <ChatComponent appRef={appRef} workerIdFromUrl={workerIdFromUrl} />
        </>
      )}
    </div>
  );
}

export default App;
