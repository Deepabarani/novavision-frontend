import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import "./MainLayout.css";

const MainLayout = () => {

    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate(ROUTES.LOGIN, { replace: true });
    };

    return (
        <Box className="main-layout">
            <AppBar position="static">
                <Toolbar>
                    <Typography
                        variant="h6"
                        className="main-layout-title"
                    >
                        NovaVision
                    </Typography>

                    <Button color="inherit" onClick={handleLogout}>
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            <Box className="main-layout-content">
                <Outlet />
            </Box>
        </Box>
    );
};

export default MainLayout;