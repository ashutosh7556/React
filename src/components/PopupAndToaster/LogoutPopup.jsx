import React from "react";
import Popup from "reactjs-popup";
import "../../StyleSheets/Popup.css";

function LogoutPopup({ open, message, onConfirm, onCancel }) {
    return (
        <Popup  open={open} closeOnDocumentClick={false} modal overlayClassName="popup-overlay" contentClassName="popup-content" >
            <div className="popup-box">
                <p>{message}</p>
                <div className="popup-buttons">
                    <button className="btn-yes" onClick={onConfirm}>
                        Yes
                    </button>
                    <button className="btn-no" onClick={onCancel}>
                        No
                    </button>
                </div>
            </div>
        </Popup>
    );
}

export default LogoutPopup;
