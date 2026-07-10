const db = require("../config/db");

const getAllPatients = (callback) => {

    const sql = "SELECT * FROM patients";

    db.query(sql, callback);

};
const createPatient = (patient, callback) => {

    const sql =
        "INSERT INTO patients(name, age, gender, phone) VALUES (?, ?, ?, ?)";

    db.query(
        sql,
        [
            patient.name,
            patient.age,
            patient.gender,
            patient.phone
        ],
        callback
    );

};
const updatePatient = (id, patient, callback) => {

    const sql = `
        UPDATE patients
        SET name = ?, age = ?, gender = ?, phone = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            patient.name,
            patient.age,
            patient.gender,
            patient.phone,
            id
        ],
        callback
    );

};
const deletePatient = (id, callback) => {

    const sql = "DELETE FROM patients WHERE id = ?";

    db.query(sql, [id], callback);

};

module.exports = {
    getAllPatients,
    createPatient,
    updatePatient,
    deletePatient
};