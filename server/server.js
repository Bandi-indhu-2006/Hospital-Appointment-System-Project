const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());


require("dotenv").config();
const db = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");
const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");





app.use(patientRoutes);
app.use(authRoutes);
app.use(appointmentRoutes);
app.use(doctorRoutes);
app.use(dashboardRoutes);
const PORT = process.env.PORT;

// Home Route
app.get("/", (req, res) => {
    res.send("Hospital Appointment Backend Running 🚀");
});

// Doctors Route
app.get("/doctors", (req, res) => {

    db.query("SELECT * FROM doctors", (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});
/*app.post("/patients", (req, res) => {

    const { name, age, gender, phone } = req.body;

    const sql =
        "INSERT INTO patients(name, age, gender, phone) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, age, gender, phone], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Patient Registered Successfully"
        });

    });

});*/

app.get("/patients/:id", (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM patients WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

/*app.get("/patients", (req, res) => {

    const sql = "SELECT * FROM patients";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }
         console.log(result);

        res.json(result);

    });

});
app.put("/patients/:id", (req, res) => {

    const id = req.params.id;

    const { name, age, gender, phone } = req.body;

    const sql = `
        UPDATE patients
        SET name = ?, age = ?, gender = ?, phone = ?
        WHERE id = ?
    `;

    db.query(sql, [name, age, gender, phone, id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Patient Updated Successfully"
        });

    });

}); 
app.delete("/patients/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM patients WHERE id = ?";

    db.query(sql, [id], (err, result) => {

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

});*/


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});