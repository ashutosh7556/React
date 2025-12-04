import { useState } from "react";
import Login from "../components/AuthPages/Login.jsx";

function HomePage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    return (
        <div>
            <h1 style={{ textAlign: "center", marginTop: "50px", color: "#333", fontFamily: "Arial, sans-serif"
            }}>Welcome to the Home Page</h1>

            {!isLoggedIn ? (
                // Show login inside HomePage
                <Login onLogin={handleLogin} />
            ) : (
                // Once logged in, show dashboard link or main content
                <div>
                    <h2>You’re logged in!</h2>
                    <p>Go to your dashboard or explore other sections.</p>
                </div>
            )}
        </div>
    );
}
export default HomePage;
