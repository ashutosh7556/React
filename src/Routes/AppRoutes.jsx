import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Form from "../components/Form.jsx";
import Users from "../components/Users.jsx";
import HomePage from "../pages/HomePage.jsx";
import Login from "../components/AuthPages/Login.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import { ROUTE_PATHS } from "./RoutePaths.js";
import PostOperation from "../components/ProjectOperation/PostOperation.jsx";
import Profile from "../components/Profile.jsx";
import CartPosts from "../components/ProjectOperation/CartPosts.jsx";
import {CartProvider} from "../components/ProjectOperation/CartsContext.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";
import AllPosts from "../pages/AllPosts.jsx";

function Layout() {
    const location = useLocation();
    const token = localStorage.getItem("token");

    // Hide layout on Home, Login, and when no token (user not logged in)
    const hideLayout =
        location.pathname === ROUTE_PATHS.HOME ||
        location.pathname === ROUTE_PATHS.Login ||
        !token;

    return (
        <>
            {!hideLayout && <Header />}

            <div style={{ display: "flex", minHeight: "100vh" }}>
                <main>
                    <Routes>
                        {/* Public Routes */}
                        <Route path={ROUTE_PATHS.HOME} element={<HomePage />} />
                        <Route path={ROUTE_PATHS.Login} element={<Login />} />

                        {/* Protected Routes */}
                        <Route
                            path={ROUTE_PATHS.Dashboard}
                            element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path={ROUTE_PATHS.Profile}
                            element={
                                <ProtectedRoute>
                                    <Profile />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path={ROUTE_PATHS.ProductDetails}
                            element={
                                <ProtectedRoute>
                                    <ProductDetails />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path={ROUTE_PATHS.AllPosts}
                            element={
                                <ProtectedRoute>
                                    <AllPosts />
                                </ProtectedRoute>
                            }
                        />
                            <Route
                                path={ROUTE_PATHS.CartPosts}
                                element={
                                    <ProtectedRoute>
                                        <CartPosts />
                                    </ProtectedRoute>
                                }
                            />
                        <Route
                            path={ROUTE_PATHS.PostOperation}
                            element={
                                <ProtectedRoute>
                                    <PostOperation />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path={ROUTE_PATHS.Users}
                            element={
                                <ProtectedRoute>
                                    <Users />
                                </ProtectedRoute>
                            }
                        />

                        <Route path={ROUTE_PATHS.Setting}
                            element={
                                <ProtectedRoute>
                                    <Form />
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </main>
            </div>

            {!hideLayout && <Footer />}
        </>
    );
}
function AppRoutes() {
    return (
        <CartProvider>
        <BrowserRouter>
            <Layout />
        </BrowserRouter>
        </CartProvider>
    );
}

export default AppRoutes;
