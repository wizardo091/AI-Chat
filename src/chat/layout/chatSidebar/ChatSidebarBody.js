import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  faEdit,
  faMultiply,
  faSignOut,
  faDashboard,
  faHome,
  faEllipsisV,
  faUsers,
  faThumbtack,
  faEye,
  faLink,
  faFlag,
  faUserFriends,
  faChevronDown,
  faUser,
  faCoins,
} from "@fortawesome/free-solid-svg-icons"; // Importing the paper-plane icon
import chatSessionService from "../../../services/extensionServices/ChatSessionService";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ChatSession from "./ChatSession";
import {
  RETRIEVESESSIONS,
  SELECTSESSION,
  UPDATESESSION,
  DELETESESSION,
  INITIALSESSION,
  ADDMESSAGE,
  ISCONNECTED,
  ISDISCONNECTED,
  SETSHOWSPINNER,
} from "../../../slices/chatSessions";
import { SETWORKER, SETTEAM, SETMANAGERWORKER } from "../../../slices/worker";
import { HANDLEBROWSEMODAL } from "../../../slices/user";
import "./ChatSidebarBody.scss";
import { Tooltip } from "react-tooltip";
import iconLogo from "assets/logo/icons/icon16.png";
import userIcon from "assets/img/user.png";
import ProfileModal from "./ProfileModal";
import { create } from "@mui/material/styles/createTransitions";

const AUTOPPIA_BACKEND_URL = process.env.REACT_APP_AUTOPPIA_BACKEND_URL;
const AUTOPPIA_DASHBOARD_URL = process.env.REACT_APP_AUTOPPIA_DASHBOARD_URL;

const ChatSidebarBody = ({
  setSelectChatSession,
  handleSideBar,
  workerIdFromUrl,
}) => {
  // const isExtension = process.env.REACT_APP_MODE === "extension";
  const isExtension = useSelector((state) => state.user.mode) === "extension";
  // const isExtensionRun = useSelector((state) => state.user.run) === "extension";
  const isExtensionRun = process.env.REACT_APP_RUN === "extension";

  const dispatch = useDispatch();
  const chatSessions = useSelector((state) => state.chatSessions.chatSessions);
  const selectedSession = useSelector(
    (state) => state.chatSessions.selectSession
  );
  const webSocket = useSelector((state) => state.chatSessions.webSocket);
  const user = useSelector((state) => state.user.user);
  const workers = useSelector((state) => state.worker.workers);
  const currentWorker = useSelector((state) => state.worker.currentWorker);
  const teams = useSelector((state) => state.worker.teams);
  const currentTeam = useSelector((state) => state.worker.currentTeam);

  const [filterChatSessions, setfilterChatSessions] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState({});
  const [workerDropdown, setWorkerDropdown] = useState(null);

  // Teams state management
  const [teamDropdown, setTeamDropdown] = useState(null);

  // Remove mock teams data - using real data from Redux now

  useEffect(() => {
    setfilterChatSessions(
      chatSessions?.filter((item) => item.worker == currentWorker)
    );
  }, [chatSessions, currentWorker]);

  useEffect(() => {
    setSelectedWorker(workers?.filter((item) => item.id == currentWorker));
  }, [currentWorker]);

  useEffect(() => {
    if (selectedSession) {
      setSelectItem(selectedSession.id);
    }
  }, [selectedSession]);

  // Auto-select worker from URL parameter when workers are loaded
  useEffect(() => {
    if (workerIdFromUrl && workers && workers.length > 0) {
      // Check if the worker ID from URL exists in the workers list
      const workerExists = workers.find(
        (worker) => worker.id === workerIdFromUrl
      );
      if (workerExists && currentWorker !== workerIdFromUrl) {
        // Only change if the worker is different from current selection
        console.log(
          `🚀 Auto-selecting worker ${workerIdFromUrl} from URL parameter`
        );
        dispatch(SETWORKER(workerIdFromUrl));
        createSession();
      }
    }
  }, [workerIdFromUrl, workers, currentWorker, dispatch]);

  useEffect(() => {
    if (webSocket) {
      webSocket.start(handleOpen, handleClose, handleMessage);
    }
  }, [webSocket]);

  function handleOpen() {
    dispatch(ISCONNECTED(true));
    console.log("WebSocket connection established");
  }

  function handleClose() {
    dispatch(ISDISCONNECTED(false));
    console.log("WebSocket connection closed");
  }

  function handleMessage(msg) {
    dispatch(ADDMESSAGE(msg));
  }

  function changeWorker(id) {
    dispatch(SETWORKER(id));
    createSession();
  }

  const handleWorkerDropdown = (workerId, event) => {
    event.stopPropagation();
    setWorkerDropdown(workerDropdown === workerId ? null : workerId);
    setTeamDropdown(null); // Close team dropdown when opening worker dropdown
  };

  const handleTeamDropdown = (teamId, event) => {
    event.stopPropagation();
    setTeamDropdown(teamDropdown === teamId ? null : teamId);
    setWorkerDropdown(null); // Close worker dropdown when opening team dropdown
  };

  const selectTeam = (teamId) => {
    dispatch(SETTEAM(teamId));

    // Find the manager worker from the workers list and set it as currentWorker
    const managerWorker = workers?.find(
      (worker) => worker.name === "Manager Worker"
    );
    if (managerWorker) {
      dispatch(SETMANAGERWORKER(managerWorker.id));
    }

    // Add logic here to handle team selection (e.g., filter workers by team)
    createSession();
  };

  const [selectItem, setSelectItem] = useState(null);

  const createSession = () => {
    dispatch(INITIALSESSION(null));
    setSelectItem(null);
  };

  const selectSession = (id) => {
    if (webSocket) {
      webSocket.finish("chatSession changed");
    }
    dispatch(INITIALSESSION(null));
    dispatch(SELECTSESSION(id));
    dispatch(SETSHOWSPINNER());
  };

  const deleteSession = (id) => {
    isExtension && handleSideBar(); //This is in only extension mode
    dispatch(INITIALSESSION(null));
    dispatch(DELETESESSION(id));
  };

  const updateSession = (id, value) => {
    dispatch(UPDATESESSION({ id: id, data: value }));
  };

  const logout = () => {
    if (isExtensionRun) {
      chatSessionService.logout();
    } else {
      window.location.href = AUTOPPIA_DASHBOARD_URL;
    }
  };

  const gotoDashboard = () => {
    window.open(AUTOPPIA_DASHBOARD_URL + "/dashboard", "_blank");
  };

  const [profileIsOpen, setProfileIsOpen] = useState(false);
  const profileRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!workers) setProfileIsOpen(true);
  }, []);

  const handleToggleProfile = () => {
    setProfileIsOpen(!profileIsOpen);
  };

  const handleClickOutside = (event) => {
    if (
      profileRef.current &&
      !profileRef.current.contains(event.target) &&
      !imgRef.current.contains(event.target)
    ) {
      setProfileIsOpen(false);
    }
    // Close dropdowns when clicking outside
    if (workerDropdown) {
      setWorkerDropdown(null);
    }
    if (teamDropdown) {
      setTeamDropdown(null);
    }
  };

  useEffect(() => {
    if (profileIsOpen || workerDropdown || teamDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    // Cleanup event listener
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [profileIsOpen, workerDropdown, teamDropdown]);

  // Add window resize listener
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Function to get the current selected item name for the browse button
  const getSelectedItemName = () => {
    if (currentTeam) {
      const selectedTeam = teams?.find((team) => team.id === currentTeam);
      return selectedTeam ? selectedTeam.name : "Browse Workers & Teams";
    } else if (currentWorker) {
      const selectedWorker = workers?.find(
        (worker) => worker.id === currentWorker
      );
      return selectedWorker ? selectedWorker.name : "Browse Workers & Teams";
    }
    return "Browse Workers & Teams";
  };

  // Function to get the current selected item's avatar for the browse button
  const getSelectedItemAvatar = () => {
    if (currentTeam) {
      const selectedTeam = teams?.find((team) => team.id === currentTeam);
      return selectedTeam ? (
        <div className="teamAvatar">
          <FontAwesomeIcon icon={faUserFriends} />
        </div>
      ) : (
        <FontAwesomeIcon icon={faUsers} />
      );
    } else if (currentWorker) {
      const selectedWorker = workers?.find(
        (worker) => worker.id === currentWorker
      );
      return selectedWorker ? (
        <img
          src={selectedWorker.avatar || iconLogo}
          alt={selectedWorker.name}
          className="workerAvatar"
        />
      ) : (
        <FontAwesomeIcon icon={faUsers} />
      );
    }
    return <FontAwesomeIcon icon={faUsers} />;
  };

  return (
    <>
      <div className="sidebarHeader">
        {isExtension || isSmallScreen ? (
          <div className="closeButtonContainer">
            <FontAwesomeIcon
              icon={faMultiply}
              className="closeSidebar"
              onClick={handleSideBar}
            />
          </div>
        ) : null}

        <div className="buttonsRow">
          <div
            className="browseButton"
            onClick={() => dispatch(HANDLEBROWSEMODAL())}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                minWidth: 0,
                flex: 1,
                overflow: "hidden",
              }}
            >
              {getSelectedItemAvatar()}
              <span
                style={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  minWidth: 0,
                  flex: 1,
                  maxWidth: "100%",
                }}
                title={getSelectedItemName()}
              >
                {getSelectedItemName()}
              </span>
            </div>
            {/* <FontAwesomeIcon icon={faChevronDown} className="dropdownIcon" /> */}
          </div>
          <div className="newChatButton" onClick={createSession}>
            <FontAwesomeIcon icon={faEdit} color="white" />
            {/* <span>New</span> */}
          </div>
        </div>
      </div>

      <div className="sidebarContent">
        <div className="chatHistoryContainer">
          <h3>Recent Chats</h3>
          <div className="chatHistoryList">
            {filterChatSessions?.map((item) => (
              <ChatSession
                key={item.id}
                setSelectItem={setSelectItem}
                selectItem={selectItem === item.id}
                session={item}
                selectSession={selectSession}
                deleteSession={deleteSession}
                updateSession={updateSession}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Browse Workers & Teams Modal */}
      <div className="chatBarFooter">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {/* Enhanced Dropdown Menu */}
          <div
            ref={profileRef}
            style={{
              display: profileIsOpen ? "flex" : "none",
              position: "absolute",
              flexDirection: "column",
              background: "var(--cardBackground)",
              border: "1px solid var(--borderPrimary)",
              borderRadius: "12px",
              bottom: "100%",
              marginBottom: "8px",
              left: "0",
              width: "260px",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
              backdropFilter: "blur(10px)",
              zIndex: 1000,
            }}
          >
            <div
              style={{
                padding: "16px",
                borderBottom: "1px solid var(--borderPrimary)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "8px",
                }}
              >
                {/* <div
                  style={{
                    height: "32px",
                    width: "32px",
                    borderRadius: "50%",
                    background: "var(--primaryColor)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "white",
                    textTransform: "uppercase",
                  }}
                >
                  {user && user.first_name ? user.first_name.charAt(0) : "U"}
                </div> */}
                <span
                  style={{
                    fontWeight: "500",
                    color: "var(--fontPrimaryColor)",
                  }}
                >
                  {user ? `${user.first_name} ${user.last_name}` : "User"}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <FontAwesomeIcon
                  icon={faCoins}
                  style={{ color: "var(--warningColor)", fontSize: "12px" }}
                />
                <span
                  style={{
                    fontSize: "14px",
                    color: "var(--fontSecondaryColor)",
                  }}
                >
                  {user ? `${user.messages_left} tokens remaining` : ""}
                </span>
              </div>
            </div>
            <ul
              style={{
                listStyleType: "none",
                padding: "8px",
                margin: 0,
              }}
            >
              <li
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "background 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.background = "var(--backgroundHover)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.background = "transparent")
                }
                onClick={gotoDashboard}
              >
                <FontAwesomeIcon
                  icon={faHome}
                  style={{
                    height: "16px",
                    width: "16px",
                    color: "var(--fontSecondaryColor)",
                  }}
                  title="Dashboard"
                />
                <span
                  style={{ color: "var(--fontPrimaryColor)", fontSize: "14px" }}
                >
                  Dashboard
                </span>
              </li>
              <li
                style={{
                  padding: "12px 16px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "background 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.background = "var(--backgroundHover)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.background = "transparent")
                }
                onClick={logout}
              >
                <FontAwesomeIcon
                  icon={faSignOut}
                  style={{
                    height: "16px",
                    width: "16px",
                    color: "var(--fontSecondaryColor)",
                  }}
                  title="Log out"
                />
                <span
                  style={{ color: "var(--fontPrimaryColor)", fontSize: "14px" }}
                >
                  Sign Out
                </span>
              </li>
            </ul>
          </div>

          {/* Enhanced User Profile Section */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              width: "100%",
              cursor: "pointer",
            }}
            onClick={handleToggleProfile}
          >
            <div
              ref={imgRef}
              style={{
                height: "48px",
                width: "48px",
                borderRadius: "50%",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                transition: "all 0.2s ease",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: "600",
                color: "white",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) =>
                (e.target.style.border = "2px solid rgba(255, 255, 255, 0.4)")
              }
              onMouseLeave={(e) =>
                (e.target.style.border = "2px solid rgba(255, 255, 255, 0.2)")
              }
            >
              {user && user.first_name ? user.first_name.charAt(0) : "U"}
            </div>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <span
                style={{
                  fontWeight: "600",
                  fontSize: "16px",
                  color: "white",
                  lineHeight: "1.2",
                }}
              >
                {user ? `${user.first_name} ${user.last_name}` : "Guest User"}
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  marginTop: "4px",
                }}
              >
                <FontAwesomeIcon
                  icon={faCoins}
                  style={{ color: "#ffd700", fontSize: "12px" }}
                />
                <span
                  style={{
                    color: "rgba(255, 255, 255, 0.7)",
                    fontSize: "13px",
                    fontWeight: "500",
                  }}
                >
                  {user ? `${user.messages_left} tokens` : "0 tokens"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatSidebarBody;
