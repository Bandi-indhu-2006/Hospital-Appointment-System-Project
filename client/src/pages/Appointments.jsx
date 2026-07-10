import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../styles/Appointments.css";

function Appointments() {

    const [doctors, setDoctors] = useState([]);

    const [form, setForm] = useState({
        doctor_id: "",
        appointment_date: "",
        appointment_time: ""
    });

    useEffect(() => {
        loadDoctors();
    }, []);

    async function loadDoctors() {

        try {

            const token = localStorage.getItem("token");

            const response = await api.get("/doctors", {
                headers: {
                    Authorization: token
                }
            });

            setDoctors(response.data);

        } catch (error) {

            console.error(error);
            alert("Unable to fetch doctors");

        }

    }

    function handleChange(e) {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            await api.post(

                "/appointments",

                {
                    doctor_id: form.doctor_id,
                    appointment_date: form.appointment_date,
                    appointment_time: form.appointment_time
                },

                {
                    headers: {
                        Authorization: token
                    }
                }

            );

            alert("Appointment Booked Successfully ✅");

            setForm({
                doctor_id: "",
                appointment_date: "",
                appointment_time: ""
            });

        } catch (error) {

            console.error(error);
            alert("Booking Failed");

        }

    }

    return (

        <>

            <Navbar />

            <div className="appointment-container">

                <h1>📅 Book Appointment</h1>

                <form onSubmit={handleSubmit}>

                    <select
                        name="doctor_id"
                        value={form.doctor_id}
                        onChange={handleChange}
                        required
                    >

                        <option value="">Select Doctor</option>

                        {

                            doctors.map((doctor) => (

                                <option
                                    key={doctor.id}
                                    value={doctor.id}
                                >

                                    {doctor.name} - {doctor.specialization}

                                </option>

                            ))

                        }

                    </select>

                    <input
                        type="date"
                        name="appointment_date"
                        value={form.appointment_date}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="time"
                        name="appointment_time"
                        value={form.appointment_time}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">

                        Book Appointment

                    </button>

                </form>

            </div>

        </>

    );

}

export default Appointments;