const db = require("../config/db");

const getDashboard = (req, res) => {

    db.query(

        `SELECT
            (SELECT COUNT(*) FROM users WHERE role = 'patient') AS patients,
            (SELECT COUNT(*) FROM doctors) AS doctors,
            (SELECT COUNT(*) FROM appointments) AS appointments`,

        (err, result) => {

            if (err)
                return res.status(500).json(err);

            res.json(result[0]);

        }

    );

};

module.exports = {

    getDashboard

};