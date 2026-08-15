import { NavLink } from "react-router-dom";
import {
    Dashboard,
    MedicalServices,
    People,
    CalendarMonth,
} from "@mui/icons-material";

import { ROUTES } from "../../constants/routes";

import "./Sidebar.css";

const Sidebar = () => {
    return (
        <aside className="sidebar">

            <nav className="sidebar-nav">

                <NavLink
                    to={ROUTES.DASHBOARD}
                    className="sidebar-link"
                >
                    <Dashboard />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink
                    to={ROUTES.DOCTORS}
                    className="sidebar-link"
                >
                    <MedicalServices />
                    <span>Doctors</span>
                </NavLink>

                <NavLink
                    to={ROUTES.PATIENTS}
                    className="sidebar-link"
                >
                    <People />
                    <span>Patients</span>
                </NavLink>

                <NavLink
                    to={ROUTES.APPOINTMENTS}
                    className="sidebar-link"
                >
                    <CalendarMonth />
                    <span>Appointments</span>
                </NavLink>

            </nav>

        </aside>
    );
};

export default Sidebar;