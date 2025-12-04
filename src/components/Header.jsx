import React, {useState} from "react";
import {toast} from "react-toastify";
import ClientApi from "../service/ClientApi.js";
import {API_URL} from "../api/ClientUrl.js";
import LogoutPopup from "../components/PopupAndToaster/LogoutPopup.jsx";
import {useNavigate} from "react-router-dom";
import Profile from "./Profile.jsx";
import {usePosts} from "../pages/usePosts.jsx";

function Header() {
    const [openLogoutPopup, setOpenLogoutPopup] = useState(false);
    const navigate = useNavigate();
    const [popupOpen, setPopupOpen] = useState(false);
    const {search, setSearch} = usePosts();
    async function handleLogoutConfirm() {
        try {
            await ClientApi.post(API_URL.LOGOUT);
            toast.success("Logged out successfully!");
        } catch (err) {
            toast.error("Logout failed", err);
        } finally {
            window.location.href = "/";
        }
    }
    //store user info
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

    const [selectedOption, setSelectedOption] = useState(storedUser.name || "User");

    const handleSelect = (e) => {
        const value = e.target.value;
        if (value === "logout") {
            setOpenLogoutPopup(true);
            // Reset dropdown back to username
            setSelectedOption(storedUser.name);
        }
        if (value === "profile") {
            setPopupOpen(true);
            // Reset dropdown back to username
            setSelectedOption(storedUser.name);
        } else {
            setSelectedOption(value);
        }
    };
    return (
        <header
            className="fixed top-0 left-0 w-full h-16 bg-gray-500 shadow-md px-6 flex items-center justify-between z-50">
            {/* Left Section – Title */}
            <div className="flex items-center gap-3 justify-start">
                <h1 className="text-xl font-bold text-gray-700">My Dashboard</h1>


                <>
                { (storedUser.role === "admin" || storedUser.role==="author")  &&(

                <a href="/post-operation" className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500
                     text-white shadow-md hover:shadow-xl hover:scale-105 transition cursor-pointer">
                    🖍️
                </a>
                    )}
              <a href="/Dashboard" className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md hover:shadow-xl hover:scale-105 transition"
                >
                    🏠
                </a>
                    </>

            </div>
            {/* Right Section – Buttons */}

            <div className="flex items-center gap-4">
                {/* Home Button */}
                <a
                    href="/chats"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500
                 text-white shadow-md hover:shadow-xl hover:scale-105 transition"
                >
                    💬
                </a>


                {/* Cart */}
                <button
                    onClick={() => navigate("/cart-posts")}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-200 to-emerald-200
                 text-white shadow-md hover:shadow-xl hover:scale-105 transition"
                >
                    🛒
                </button>
                <select value={selectedOption} onChange={handleSelect} className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500
               text-black shadow hover:shadow-xl hover:scale-105 transition cursor-pointer"
                >
                    <option value={storedUser.name}>{storedUser.name}</option>
                    <option value="profile">Profile</option>
                    <option value="logout">Logout</option>
                </select>
            </div>

            {/* Logout Popup */}
            <LogoutPopup
                open={openLogoutPopup}
                message="Are you sure you want to log out?"
                onConfirm={handleLogoutConfirm}
                onCancel={() => setOpenLogoutPopup(false)}
            />
            <Profile
                open={popupOpen}
                onClose={() => setPopupOpen(false)}
            />
        </header>

    );
}

export default Header;
