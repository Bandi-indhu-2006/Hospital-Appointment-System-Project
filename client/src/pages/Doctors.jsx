import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "../styles/Doctors.css";

function Doctors() {

    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        fetchDoctors();
    }, []);

    async function fetchDoctors() {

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

    return (

        <>

            <Navbar />

            <div className="doctors-container">

                <h1>👨‍⚕️ Our Doctors</h1>

                <div className="doctor-grid">

                    {

                        doctors.map((doctor) => (

                            <div
                                key={doctor.id}
                                className="doctor-card"
                            >

                                <h2>{doctor.name}</h2>

                                <p>

                                    <strong>Specialization:</strong>

                                    {" "}

                                    {doctor.specialization}

                                </p>

                                <p>

                                    <strong>Experience:</strong>

                                    {" "}

                                    {doctor.experience} Years

                                </p>

                                <p>

                                    <strong>Consultation Fee:</strong>

                                    {" "}

                                    ₹{doctor.fees}

                                </p>

                            </div>

                        ))

                    }

                </div>

            </div>

        </>

    );

}

export default Doctors;