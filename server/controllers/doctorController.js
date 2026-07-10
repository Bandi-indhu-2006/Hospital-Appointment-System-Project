const doctorModel = require("../models/doctorModel");

// GET
const getDoctors = (req, res) => {

    doctorModel.getDoctors((err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// POST
const addDoctor = (req, res) => {

    doctorModel.addDoctor(req.body, (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.status(201).json({
            message: "Doctor Added Successfully"
        });

    });

};

// PUT
const updateDoctor = (req, res) => {

    doctorModel.updateDoctor(
        req.params.id,
        req.body,
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "Doctor Updated Successfully"
            });

        }
    );

};

// DELETE
const deleteDoctor = (req, res) => {

    doctorModel.deleteDoctor(
        req.params.id,
        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "Doctor Deleted Successfully"
            });

        }
    );

};
const searchDoctors = (req, res) => {

    doctorModel.searchDoctors(

        req.query.specialization,

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json(result);

        }

    );

};

module.exports = {
    getDoctors,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    searchDoctors
};