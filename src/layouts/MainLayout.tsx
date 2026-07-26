import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
    const userName = "John";
    return (
        <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
            <AppBar position="static">
                <Toolbar>
                    <Typography
                        variant="h6"
                        sx={{ flexGrow: 1, fontWeight: "bold" }}
                    >
                        NovaVision
                    </Typography>

                    <Typography sx={{ mr: 2 }}>
                        Welcome {userName}
                    </Typography>

                    <Button color="inherit">
                        Logout
                    </Button>
                </Toolbar>
            </AppBar>

            <Box sx={{ p: 3 }}>
                <Outlet />
            </Box>
        </Box>
    );
};

export default MainLayout;