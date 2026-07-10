const db = require("../config/db");

// Book Appointment
const bookAppointment = (appointment, callback) => {

    const sql = `
    INSERT INTO appointments
    (patient_id, doctor_id, appointment_date, appointment_time)
    VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            appointment.patient_id,
            appointment.doctor_id,
            appointment.appointment_date,
            appointment.appointment_time
        ],
        callback
    );
};

// Get All Appointments
const getAppointments = (userId, callback) => {

    const sql = `

        SELECT

            a.id,

            u.name AS patient_name,

            d.name AS doctor_name,

            d.specialization,

            d.fees,

            a.appointment_date,

            a.appointment_time

        FROM appointments a

        JOIN users u
        ON a.patient_id = u.id

        JOIN doctors d
        ON a.doctor_id = d.id

        WHERE a.patient_id = ?

    `;

    db.query(sql, [userId], callback);

};

// Cancel Appointment
const cancelAppointment = (id, callback) => {

    db.query(
        "DELETE FROM appointments WHERE id=?",
        [id],
        callback
    );

};

module.exports = {

    bookAppointment,
    getAppointments,
    cancelAppointment

};