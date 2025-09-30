import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import "./Modal.scss";
import iconWarning from "assets/img/warning-48.png";
import {
  HANDLEWORKERMODAL,
  LISTWORKERS,
  LISTTEAMS,
  subscribeWorkers,
} from "../../slices/worker";

export default function WorkerModal() {
  const dispatch = useDispatch();
  const open = useSelector((state) => state.worker.workerModal);
  // const [open, setOpen] = React.useState(false);
  const handleOpen = () => dispatch(HANDLEWORKERMODAL());
  const handleClose = () => dispatch(HANDLEWORKERMODAL());

  const refreshWorker = () => {
    dispatch(LISTWORKERS());
    dispatch(LISTTEAMS());
    // dispatch(subscribeWorkers());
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
        <div className="modal-box">
          <div className="modal-header">
            <img
              src={iconWarning}
              alt="warning"
              style={{ width: "30px", height: "30px" }}
            />
            <h2>No Worker Information</h2>
          </div>
          <div className="modal-body">
            <p>Worker information is currently unavailable. Please try refreshing.</p>
          </div>
          <div className="modal-actions">
            <button className="modal-btn modal-btn-secondary" onClick={handleClose}>
              Close
            </button>
            <button className="modal-btn modal-btn-primary" onClick={refreshWorker}>
              Refresh
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
