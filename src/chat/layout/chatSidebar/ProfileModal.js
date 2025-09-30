import React from "react";
import Modal from "react-modal";
import "./ProfileModal.scss"; // Add your CSS for styling the modal

const ProfileModal = ({ isOpen, onRequestClose, logout }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Menu"
      ariaHideApp={false} // Important for accessibility; should be set to false only if you have no other app element
      style={{
        content: {
          top: "50%",
          left: "50%",
          right: "auto",
          bottom: "auto",
          marginRight: "-50%",
          transform: "translate(-50%, -50%)",
        },
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.75)",
        },
      }}
    >
      {/* <button onClick={onRequestClose} style={{ float: "right" }}>
        X
      </button> */}
      <ul>
        <li>Settings</li>
        <li onClick={logout}>Log Out</li>
      </ul>
    </Modal>
  );
};

export default ProfileModal;
