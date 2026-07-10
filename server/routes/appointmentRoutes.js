const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const appointmentController =
require("../controllers/appointmentController");

router.post(
    "/appointments",
    verifyToken,
    appointmentController.bookAppointment
);

router.get(
    "/appointments",
    verifyToken,
    appointmentController.getAppointments
);

router.delete(
    "/appointments/:id",
    verifyToken,
    appointmentController.cancelAppointment
);

module.exports = router;