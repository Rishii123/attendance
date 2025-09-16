const express = require("express");
const { startAttendanceSession, markAttendance } = require("../controllers/attendanceController.js");

const router = express.Router();

// Teacher generates QR attendance session
router.post("/session", startAttendanceSession);

// Student marks attendance by scanning QR
router.post("/mark", markAttendance);

module.exports = router;
