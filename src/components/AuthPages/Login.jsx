import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ClientApi from "../../service/ClientApi.js";
import { API_URL } from "../../api/ClientUrl.js";
import {toast}from "react-toastify";
import "../../StyleSheets/LoginCss.css"


function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const Navigator = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) {
            return toast.error("Email is required");
        }

        if (!password) {
            return toast.error("Password is required");
        }
        try {
            const res = await ClientApi.post(API_URL.GET_USER, { email, password });

            const token = res.data.token;
            const user = { ...res.data.user, role: res.data.roles };

            localStorage.setItem("user", JSON.stringify(user));
            localStorage.setItem("token", token);

            setEmail("");
            setPassword("");

            if (user && user.role === "admin" || user.role === "author") {
                Navigator('/dashboard');
            }else
                Navigator('/post-operation');

            console.log("Login Successful", res.data);
            toast.success("Login Successful!");
        } catch (error) {
            console.error("Login failed:", error.response || error);
            toast.error("Login failed! Check your credentials.");
        }
    };
    return (
        <form onSubmit={handleSubmit} className="login_form">
            <div className="login_container">
                <h2 className="login_title">Login Page</h2>
                <input type="email"  className="login_input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"
                />
                <input type="password" className="login_input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password"

                />
                <button type="submit" className="login_button" >
                    Login
                </button>
            </div>
        </form>
    );
}
export default Login;
