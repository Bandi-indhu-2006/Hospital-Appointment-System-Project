const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");
const doctorController = require("../controllers/doctorController");

router.get("/doctors", verifyToken, doctorController.getDoctors);

router.post("/doctors", verifyToken, doctorController.addDoctor);

router.put("/doctors/:id", verifyToken, doctorController.updateDoctor);


router.delete(
    "/doctors/:id",
    verifyToken,
    authorize("admin"),
    doctorController.deleteDoctor
);

router.get(
    "/search",
    verifyToken,
    doctorController.searchDoctors
);
module.exports = router;