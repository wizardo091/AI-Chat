import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import "./Modal.scss";
import iconWarning from "assets/img/warning-48.png";
import { HANDLEWAERNINGMODAL } from "../../slices/user";

export default function WarningModal() {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.user.warningModal);
  // const [open, setOpen] = React.useState(false);
  const handleOpen = () => dispatch(HANDLEWAERNINGMODAL());
  const handleClose = () => dispatch(HANDLEWAERNINGMODAL());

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
              <span>You have not enough tokens.</span>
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
              <button className="chatBtn">Dashboard</button>
            </div>
          </Typography>
        </div>
      </Modal>
    </div>
  );
}
