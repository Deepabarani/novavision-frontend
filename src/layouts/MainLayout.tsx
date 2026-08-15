import { AppBar, Box, Button, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import "./MainLayout.css";
import logo from "../assets/novavision-logo.png";
import Sidebar from "../components/Sidebar/Sidebar.tsx";

const MainLayout = () => {

    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate(ROUTES.LOGIN, { replace: true });
    };

    return (
        <Box className="main-layout">
            <AppBar
                position="static"
                className="main-layout-header"
            >
                <Toolbar>
                    <Box className="main-layout-brand">
                        <img
                            src={logo}
                            alt="NovaVision"
                            className="main-layout-logo"
                        />
                    </Box>

                    <Button color="inherit" onClick={handleLogout}>
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            <Box className="main-layout-body">

                <Sidebar />

                <Box className="main-layout-content">
                    <Outlet />
                </Box>

            </Box>

        </Box>
    );
};

export default MainLayout;