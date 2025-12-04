import React, { useRef, useState } from "react";
import Popup from "reactjs-popup";
import ClientApi from "../service/ClientApi.js";
import { API_URL } from "../api/ClientUrl.js";

function Profile({ open, onClose }) {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    const fileInputRef = useRef(null);

    const [selectedImage, setSelectedImage] = useState(
        storedUser.profile_image
            ? `http://localhost:8000/storage/${storedUser.profile_image}`
            : null
    );

    const [file, setFile] = useState(null);

    // When new file selected
    const handleImageChange = (event) => {
        const selectedFile = event.target.files[0];
        if (!selectedFile) return;

        setFile(selectedFile);

        // Instant preview
        const reader = new FileReader();
        reader.onloadend = () => setSelectedImage(reader.result);
        reader.readAsDataURL(selectedFile);

        handleSave(selectedFile); // auto upload
    };

    const handleImageClick = () => fileInputRef.current.click();

    // Upload to backend
    const handleSave = async (selectedFile) => {
        const uploadFile = selectedFile || file;
        if (!uploadFile) return;

        const formData = new FormData();
        formData.append("profile_image", uploadFile);

        try {
            const response = await ClientApi.post(
                API_URL.UPDATE_PROFILE_IMAGE,
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            const updatedUser = {
                ...storedUser,
                ...response.data.user
            };

            localStorage.setItem("user", JSON.stringify(updatedUser));

            // Update preview
            setSelectedImage(response.data.profile_image_url);

        } catch (error) {
            console.error("Error uploading image:", error);
        }
    };

    return (
        <Popup
            open={open}
            closeOnDocumentClick={false}
            modal
        >
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">

                {/* Popup Box */}
                <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 animate-fadeIn">

                    <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                        User Profile
                    </h2>

                    <div className="flex flex-col md:flex-row gap-6 items-center">

                        {/* Image Section */}
                        <div className="flex flex-col items-center">
                            <input
                                type="file"
                                ref={fileInputRef}
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                            />

                            <img src={selectedImage || "/default-avatar.png"} alt="Profile"
                                className="w-40 h-40 object-cover rounded-xl shadow cursor-pointer hover:scale-135 transition"
                                onClick={handleImageClick}
                            />

                            <h3 className="mt-3 text-lg font-semibold text-gray-700  ">
                                User Profile
                            </h3>
                        </div>

                        {/* User Info */}
                        <div className="text-gray-700 space-y-2 w-full">
                            <h1 className="text-xl font-bold bg-gray-200 rounded-lg px-3 py-2 shadow-sm">
                                Welcome, {storedUser.name}!
                            </h1>

                            <p className="text-sm">
                                <span className="font-semibold">Role:</span> {storedUser.role}
                            </p>

                            <p className="text-sm">
                                <span className="font-semibold">Email:</span> {storedUser.email}
                            </p>

                            <p className="text-sm text-gray-500">
                                Here’s a summary of your data and activity.
                            </p>
                        </div>
                    </div>

                    {/* Close Button */}
                    <div className="mt-6 text-center">
                        <button onClick={onClose}
                            className="px-6 py-2  bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition hover:scale-130  "
                        >
                            Close
                        </button>
                    </div>

                </div>
            </div>
        </Popup>
    );
}

export default Profile;
