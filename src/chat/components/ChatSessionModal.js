import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import "./Modal.scss";
import iconWarning from "assets/img/warning-48.png";
import {
  HANDLECHATSESSIONMODAL,
  RETRIEVESESSIONS,
  subscribeToObservables,
} from "../../slices/chatSessions";

export default function ChatSessionModal() {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.chatSessions.chatSessionModal);
  // const [open, setOpen] = React.useState(false);
  const handleOpen = () => dispatch(HANDLECHATSESSIONMODAL());
  const handleClose = () => dispatch(HANDLECHATSESSIONMODAL());

  const user = useSelector((state) => state.user.user);

  const refreshChatSession = () => {
    dispatch(RETRIEVESESSIONS());
    handleClose();
  };

  return (
    <div>
      {/* <Button onClick={handleOpen}>Open modal</Button> */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="box">
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <div style={{ display: "flex", flexDirection: "row" }}>
              <img
                src={iconWarning}
                alt="warning"
                style={{ width: "30px", height: "30px" }}
              />
              <span>There is no connection with Coworker.</span>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2, gap: 2 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "right",
              }}
            >
              <button className="chatBtn" onClick={handleClose}>
                Close
              </button>
              <button className="chatBtn" onClick={refreshChatSession}>
                Refresh
              </button>
            </div>
          </Typography>
        </div>
      </Modal>
    </div>
  );
}
