const appointmentModel = require("../models/appointmentModel");

// Book Appointment
const bookAppointment = (req, res) => {

    const appointmentData = {

        patient_id: req.user.id,   // From JWT

        doctor_id: req.body.doctor_id,

        appointment_date: req.body.appointment_date,

        appointment_time: req.body.appointment_time

    };

    appointmentModel.bookAppointment(

        appointmentData,

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.status(201).json({

                message: "Appointment Booked Successfully"

            });

        }

    );

};

// View Appointments
const getAppointments = (req, res) => {

    appointmentModel.getAppointments(

        req.user.id,

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json(result);

        }

    );

};

// Cancel Appointment
const cancelAppointment = (req, res) => {

    appointmentModel.cancelAppointment(
        req.params.id,
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "Appointment Cancelled Successfully"
            });

        }
    );

};

module.exports = {

    bookAppointment,
    getAppointments,
    cancelAppointment

};