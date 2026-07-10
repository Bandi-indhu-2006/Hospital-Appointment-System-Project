const express = require("express");

const router = express.Router();

const patientController = require("../controllers/patientController");

const verifyToken = require("../middleware/authMiddleware");

router.post("/patients", patientController.createPatient);
router.get("/patients", verifyToken, patientController.getPatients);
router.put("/patients/:id", patientController.updatePatient);
router.delete("/patients/:id", patientController.deletePatient);
module.exports = router;