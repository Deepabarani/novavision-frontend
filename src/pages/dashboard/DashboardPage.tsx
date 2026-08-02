import { Typography } from "@mui/material";
import {useAuth} from "../../context/AuthContext.tsx";

const DashboardPage = () => {

    const { user } = useAuth();

    return (
        <>
            <Typography variant="h4">
                Welcome {user?.username}
            </Typography>
        </>
    );
};

export default DashboardPage;