import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Register.css";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
      
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await api.post("/register", form);

            alert("Registration Successful ✅");

            navigate("/");

        } catch (error) {

            console.error(error);

            alert("Registration Failed");

        }

    };

    return (

        <div className="register-container">

            <h1>🏥 Hospital Appointment System</h1>

            <h2>Create Account</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Full Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

           

                <button type="submit">
                    Register
                </button>

            </form>

            <p>

                Already have an account?

                <Link to="/"> Login</Link>

            </p>

        </div>

    );

}

export default Register;