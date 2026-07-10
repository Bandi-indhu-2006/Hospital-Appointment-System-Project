import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../styles/Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({
        doctors: 0,
        patients: 0,
        appointments: 0
    });

    async function fetchDashboard() {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/dashboard", {
                headers: {
                    Authorization: token
                }
            });

            setDashboard(response.data);

        } catch (error) {

            console.log(error);
            alert("Unable to load Dashboard");

        }

    }

    useEffect(() => {

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/");
            return;
        }

        fetchDashboard();

    }, [navigate]);

    return (

        <>

            <Navbar />

            <div className="dashboard">

                <h1>🏥 Hospital Dashboard</h1>

                <div className="cards">

                    <div className="card">

                        <h2>👨‍⚕️ Doctors</h2>

                        <h1>{dashboard.doctors}</h1>

                    </div>

                    <div className="card">

                        <h2>🧑 Patients</h2>

                        <h1>{dashboard.patients}</h1>

                    </div>

                    <div className="card">

                        <h2>📅 Appointments</h2>

                        <h1>{dashboard.appointments}</h1>

                    </div>

                </div>

                <div className="dashboard-buttons">

                    <Link to="/doctors">
                        <button>View Doctors</button>
                    </Link>

                    <Link to="/appointments">
                        <button>Book Appointment</button>
                    </Link>

                    <Link to="/myappointments">
                        <button>My Appointments</button>
                    </Link>

                </div>

            </div>

        </>

    );

}

export default Dashboard;