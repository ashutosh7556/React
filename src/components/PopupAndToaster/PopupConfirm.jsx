import React from "react";
import Popup from "reactjs-popup";
import "../../StyleSheets/Popup.css";

function PopupConfirm({ open, message, onConfirm, onCancel }) {
    return (
        <Popup open={open} closeOnDocumentClick={false}  modal overlayClassName="popup-overlay" contentClassName="popup-content"
        >
            <div>
                <p>{message}</p>
                <button className="btn-yes" onClick={onConfirm}>Yes</button>
                <button className="btn-no" onClick={onCancel}>No</button>
            </div>
        </Popup>
    );
}
export default PopupConfirm;
