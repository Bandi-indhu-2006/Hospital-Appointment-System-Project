import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");

        alert("Logged Out Successfully");

        navigate("/");

    };

    return (

        <nav className="navbar">

            <div className="logo">

                🏥 Hospital Appointment System

            </div>

            <div className="nav-links">

                <Link to="/dashboard">
                    Dashboard
                </Link>

                <Link to="/doctors">
                    Doctors
                </Link>

                <Link to="/appointments">
                    Book Appointment
                </Link>

                <Link to="/myappointments">
                    My Appointments
                </Link>

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;