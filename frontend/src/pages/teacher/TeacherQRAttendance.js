import React from "react";
import { useDispatch, useSelector } from "react-redux";  // only once
import { Button, Paper, Typography } from "@mui/material";
import QRCode from "react-qr-code";
import { startAttendanceSession } from "../../redux/attendanceRelated/attendanceHandle";

const TeacherQRAttendance = () => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const { session, loading, error } = useSelector((state) => state.attendance);

  const handleGenerateQR = () => {
    dispatch(
      startAttendanceSession({
        classId: currentUser.teachSclass?._id,
        subjectId: currentUser.teachSubject?._id,
        teacherId: currentUser._id,
        expiresIn: 120,
      })
    );
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5">QR Attendance</Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={handleGenerateQR}
        disabled={loading}
        sx={{ mt: 2 }}
      >
        {loading ? "Generating..." : "Generate QR"}
      </Button>

      {error && <Typography color="error">{error}</Typography>}
      {session && (
        <>
          <Typography sx={{ mt: 2 }}>
            ✅ Session started! ID: {session.sessionId}
          </Typography>
          <Paper sx={{ p: 2, mt: 2, display: "inline-block" }} elevation={1}>
            {/* Render QR code using the qrCode string returned from backend */}
            <QRCode value={session.qrCode} size={180} />
            <Typography variant="caption" display="block" sx={{ mt: 1 }}>
              Expires in ~2 minutes
            </Typography>
          </Paper>
        </>
      )}
    </Paper>
  );
};

export default TeacherQRAttendance;
