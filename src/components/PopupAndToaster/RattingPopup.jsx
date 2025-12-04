import Popup from "reactjs-popup";
import React from "react";


function RattingPopup({ open, message, onConfirm, onCancel, rating, setRating,note, setNote }) {
    return (
        <Popup
            open={open}
            closeOnDocumentClick={false}
            modal
            overlayClassName="popup-overlay"
            contentClassName="popup-content"
        >
            <div>
                <p>{message}</p>
                <p>Selected Rating: {rating ? `${rating} ⭐` : "None"}</p>

                <div style={{ marginTop: "10px" }}>
                    {[1, 2, 3, 4, 5].map((num) => (
                        <button
                            key={num}
                            onClick={() => setRating(num)}
                            style={{
                                margin: "5px",
                                padding: "8px 12px",
                                backgroundColor: rating === num ? "orange" : "lightgray",
                                borderRadius: "5px",
                                border: "none",
                                cursor: "pointer",
                            }}
                        >
                            {} ⭐
                        </button>
                    ))}

                    <div className="textarea-note" style={{ marginTop: "10px" }}>
                        <label htmlFor="note">Additional Note:</label>
                        <textarea
                            placeholder="Write a note (optional)"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            style={{ width: "100%", marginTop: "5px" }}
                        />
                        </div>
                </div>

                <div style={{ marginTop: "15px" }}>
                    <button className="btn-yes" onClick={onConfirm}>Yes</button>
                    <button className="btn-no" onClick={onCancel}>No</button>
                </div>
            </div>

        </Popup>
    );
}

export default RattingPopup;

