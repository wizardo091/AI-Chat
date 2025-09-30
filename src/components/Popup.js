export const Popup = ({ onClose }) => {
    return (
      <div className="popup">
        <div className="popup-inner">
          <h3>Delete chat?</h3>
          <p>This will delete Daphne ASGI Health Check.</p>
          <div className="popup-buttons">
            <button onClick={onClose} className="cancel-button">Cancel</button>
            <button onClick={() => alert('Deleted!')} className="delete-button">Delete</button>
          </div>
        </div>
      </div>
    );
  };