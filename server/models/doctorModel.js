const db = require("../config/db");

// Get all doctors
const getDoctors = (callback) => {
    db.query("SELECT * FROM doctors", callback);
};

// Add doctor
const addDoctor = (doctor, callback) => {

    const sql = `
        INSERT INTO doctors
        (name, specialization, experience, fees)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            doctor.name,
            doctor.specialization,
            doctor.experience,
            doctor.fees
        ],
        callback
    );

};

// Update doctor
const updateDoctor = (id, doctor, callback) => {

    const sql = `
        UPDATE doctors
        SET name=?, specialization=?, experience=?, fees=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            doctor.name,
            doctor.specialization,
            doctor.experience,
            doctor.fees,
            id
        ],
        callback
    );

};

// Delete doctor
const deleteDoctor = (id, callback) => {

    db.query(
        "DELETE FROM doctors WHERE id=?",
        [id],
        callback
    );

};
const searchDoctors = (specialization, callback) => {

    db.query(

        "SELECT * FROM doctors WHERE specialization=?",

        [specialization],

        callback

    );

};


module.exports = {

    getDoctors,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    searchDoctors

};