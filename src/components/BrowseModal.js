import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMultiply,
  faUserFriends,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import "./BrowseModal.scss";

const BrowseModal = ({
  open,
  onClose,
  workers,
  teams,
  currentWorker,
  currentTeam,
  changeWorker,
  selectTeam,
  iconLogo,
  workerIdFromUrl,
}) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("browseModal")) {
      onClose();
    }
  };

  return (
    <div className="browseModal" onClick={handleBackdropClick}>
      <div className="browseModalContent">
        <div className="browseModalHeader">
          <h2>Browse Workers & Teams</h2>
          <FontAwesomeIcon
            icon={faMultiply}
            className="closeModal"
            onClick={onClose}
          />
        </div>
        <div className="browseModalBody">
          {/* Workers Section */}
          <div className="modalSection">
            {workers.length > 0 && (
              <h3 className="modalSectionTitle">Workers</h3>
            )}
            <div className="workersGrid">
              {workers
                ?.filter((worker) => worker.name !== "Manager Worker")
                .map((worker) => (
                  <div
                    key={worker.id}
                    className={`workerCard ${
                      currentWorker === worker.id ? "selected" : ""
                    } ${workerIdFromUrl === worker.id ? "url-selected" : ""}`}
                    onClick={() => {
                      changeWorker(worker.id);
                      onClose();
                    }}
                  >
                    <div className="workerCardIcon">
                      <img
                        src={worker.avatar || iconLogo}
                        alt={worker.name}
                        className="workerCardAvatar"
                      />
                      {currentWorker === worker.id && (
                        <div className="selectedBadge">
                          <FontAwesomeIcon icon={faCheck} />
                        </div>
                      )}
                    </div>
                    <div className="workerCardContent">
                      <h3 className="workerCardName">{worker.name}</h3>
                      <p className="workerCardDescription">
                        {worker.description ||
                          "AI assistant ready to help with various tasks"}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Divider */}
          <div className="modalDivider"></div>

          {/* Teams Section */}
          <div className="modalSection">
            {teams.length > 0 && <h3 className="modalSectionTitle">Teams</h3>}
            <div className="teamsGrid">
              {teams?.map((team) => (
                <div
                  key={team.id}
                  className={`teamCard ${
                    currentTeam === team.id ? "selected" : ""
                  }`}
                  onClick={() => {
                    selectTeam(team.id);
                    onClose();
                  }}
                >
                  <div className="teamCardIcon">
                    <div className="teamCardAvatar">
                      <FontAwesomeIcon icon={faUserFriends} />
                    </div>
                    {currentTeam === team.id && (
                      <div className="selectedBadge">
                        <FontAwesomeIcon icon={faCheck} />
                      </div>
                    )}
                  </div>
                  <div className="teamCardContent">
                    <h3 className="teamCardName">{team.name}</h3>
                    <p className="teamCardDescription">{team.description}</p>
                    <p className="teamMembers">{team.members} members</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mutual Exclusivity Notice */}
          <div className="mutualExclusivityNotice">
            <p>
              Note: You can only select either one worker OR one team at a time.
              When a team is selected, the Manager Worker is automatically used.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseModal;
