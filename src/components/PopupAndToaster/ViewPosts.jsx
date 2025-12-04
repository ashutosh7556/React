import React, { useState } from "react";
import Popup from "reactjs-popup";
import "../../StyleSheets/ViewPost.css";

function ViewDetailsPopup({ open, userData, onClose }) {
    const [index, setIndex] = useState(0);

    let images = [];
    if (userData?.images) {
        try {
            images = Array.isArray(userData.images)
                ? userData.images
                : JSON.parse(userData.images);
        } catch {
            images = [];
        }
    }

    const nextImage = () => {
        setIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    return (
        <Popup
            open={open}
            closeOnDocumentClick={false}
            modal

        >
            <div className="view-details-container">

                <h2 className="popup-title">User Details</h2>

                {userData ? (
                    <div className="details-content">

                        {/* IMAGE SLIDER */}
                        {images.length > 0 ? (
                            <div className="slider-wrapper">
                                <button className="slide-btn" onClick={prevImage}>❮</button>

                                <img
                                    className="slider-img"
                                    src={`http://localhost:8000/storage/${images[index]}`}
                                    alt="slide-img"
                                />

                                <button className="slide-btn" onClick={nextImage}>❯</button>
                            </div>
                        ) : (
                            <p>No Images</p>
                        )}


                        <p><strong>Title:</strong> {userData.title}</p>
                        <p><strong>Content:</strong> {userData.content}</p>
                        <p><strong>Category:</strong> {userData.category?.name || "-"}</p>
                        <p><strong>Author:</strong> {userData.user?.name || "-"}</p>

                    </div>
                ) : (
                    <p>No user data available.</p>
                )}

                <button className="btn-close" onClick={onClose}>
                    Close
                </button>
            </div>
        </Popup>
    );
}

export default ViewDetailsPopup;
