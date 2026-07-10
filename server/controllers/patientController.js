const patientModel = require("../models/patientModel");

const getPatients = (req, res) => {

    patientModel.getAllPatients((err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

};
const createPatient = (req, res) => {

    patientModel.createPatient(req.body, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: "Patient Registered Successfully"
        });

    });

};
const updatePatient = (req, res) => {

    const id = req.params.id;

    patientModel.updatePatient(id, req.body, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Patient Not Found"
            });
        }

        res.json({
            message: "Patient Updated Successfully"
        });

    });

};
const deletePatient = (req, res) => {

    const id = req.params.id;

    patientModel.deletePatient(id, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Patient Not Found"
            });
        }

        res.json({
            message: "Patient Deleted Successfully"
        });

    });

};
module.exports = {
    getPatients,
    createPatient,
        updatePatient,
        deletePatient

};