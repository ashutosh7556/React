import AppRoutes from "./Routes/AppRoutes.jsx";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Profile from "./components/Profile.jsx";

function App() {
    return (
        <>
            <ToastContainer position="bottom-right" autoClose={3000} />
        <AppRoutes/>
        </>
    );
}
export default App;
