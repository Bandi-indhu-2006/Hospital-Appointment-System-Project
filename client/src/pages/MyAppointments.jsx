import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../styles/MyAppointments.css";

function MyAppointments() {

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        fetchAppointments();
    }, []);

    async function fetchAppointments() {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/appointments", {
                headers: {
                    Authorization: token
                }
            });

            setAppointments(response.data);

        } catch (error) {

            console.error(error);
            alert("Unable to load appointments");

        }

    }

    async function cancelAppointment(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to cancel this appointment?"
        );

        if (!confirmDelete) return;

        try {

            const token = localStorage.getItem("token");

            await api.delete(`/appointments/${id}`, {
                headers: {
                    Authorization: token
                }
            });

            alert("Appointment Cancelled Successfully");

            fetchAppointments();

        } catch (error) {

            console.error(error);

            alert("Unable to cancel appointment");

        }

    }

    return (

        <>

            <Navbar />

            <div className="myappointments-container">

                <h1>📅 My Appointments</h1>

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Doctor</th>

                            <th>Specialization</th>

                            <th>Fees</th>

                            <th>Date</th>

                            <th>Time</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            appointments.length > 0 ?

                            appointments.map((appointment) => (

                                <tr key={appointment.id}>

                                    <td>{appointment.id}</td>

                                    <td>{appointment.doctor_name || appointment.doctor_id}</td>

                                    <td>{appointment.specialization || "-"}</td>

                                    <td>₹{appointment.fees || "-"}</td>

                                    <td>{appointment.appointment_date}</td>

                                    <td>{appointment.appointment_time}</td>

                                    <td>

                                        <button
                                            className="cancel-btn"
                                            onClick={() =>
                                                cancelAppointment(appointment.id)
                                            }
                                        >

                                            Cancel

                                        </button>

                                    </td>

                                </tr>

                            ))

                            :

                            <tr>

                                <td colSpan="7">

                                    No Appointments Found

                                </td>

                            </tr>

                        }

                    </tbody>

                </table>

            </div>

        </>

    );

}

export default MyAppointments;