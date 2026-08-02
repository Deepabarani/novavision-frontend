import {Route, Routes} from "react-router-dom";
import LoginPage from "../pages/login/LoginPage.tsx";
import DashboardPage from "../pages/dashboard/DashboardPage.tsx";
import DoctorPage from "../pages/doctor/DoctorPage.tsx";
import PatientPage from "../pages/patient/PatientPage.tsx";
import AppointmentPage from "../pages/appointment/AppointmentPage.tsx";
import NotFoundPage from "../pages/notfound/NotFoundPage.tsx";
import {ROUTES} from "../constants/routes"
import MainLayout from "../layouts/MainLayout.tsx";
import ProtectedRoute from "../components/ProtectedRoutes";

const AppRoutes = () =>{
    return (
        <Routes>

            <Route path={ROUTES.LOGIN} element={<LoginPage />} />

            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>

                    <Route
                        path={ROUTES.DASHBOARD}
                        element={<DashboardPage />}
                    />

                    <Route
                        path={ROUTES.DOCTORS}
                        element={<DoctorPage />}
                    />

                    <Route
                        path={ROUTES.PATIENTS}
                        element={<PatientPage />}
                    />

                    <Route
                        path={ROUTES.APPOINTMENTS}
                        element={<AppointmentPage />}
                    />

                </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />

        </Routes>
    );
}

export default AppRoutes;