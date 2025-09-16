const AttendanceSession = require("../models/AttendanceSession.js");
const Student = require("../models/studentSchema.js");
const crypto = require('crypto'); // Add this for generating a random string

const startAttendanceSession = async (req, res) => {
  try {
    const { classId, subjectId, teacherId, expiresIn } = req.body;

    if (!classId || !subjectId || !teacherId) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    // Generate a random string for qrCode
    const qrCode = crypto.randomBytes(16).toString('hex');

    const session = new AttendanceSession({
      classId,
      subjectId,
      teacherId,
      qrCode, // Add this line
      expiresAt: new Date(Date.now() + (expiresIn || 120) * 1000) // default 2 min
    });

    await session.save();

    res.status(201).json({ success: true, sessionId: session._id, qrCode });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Student scans QR and marks attendance
const markAttendance = async (req, res) => {
  try {
    const { qrCode, studentId } = req.body;
    if (!qrCode || !studentId) {
      return res.status(400).json({ success: false, message: "qrCode and studentId are required" });
    }

    const session = await AttendanceSession.findOne({ qrCode });
    if (!session) {
      return res.status(404).json({ success: false, message: "Invalid QR code" });
    }

    if (session.expiresAt < new Date()) {
      return res.status(400).json({ success: false, message: "Session expired" });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    // Ensure the student belongs to the class of this session
    if (String(student.sclassName) !== String(session.classId)) {
      return res.status(403).json({ success: false, message: "Unauthorized: class mismatch" });
    }

    // Avoid duplicate mark for same day and subject
    const today = new Date();
    const alreadyMarked = (student.attendance || []).some((a) => {
      const sameSubject = String(a.subName) === String(session.subjectId);
      const sameDay = new Date(a.date).toDateString() === today.toDateString();
      return sameSubject && sameDay && a.status === 'Present';
    });

    if (alreadyMarked) {
      return res.status(200).json({ success: true, message: "Attendance already marked" });
    }

    student.attendance.push({
      date: today,
      status: 'Present',
      subName: session.subjectId,
    });
    await student.save();

    return res.status(200).json({ success: true, message: "Attendance marked" });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { startAttendanceSession, markAttendance };
