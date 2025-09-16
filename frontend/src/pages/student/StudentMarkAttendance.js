import React, { useState, useCallback } from "react";
import { useSelector } from "react-redux";
import { Box, Paper, Typography, Alert, Button } from "@mui/material";
import { useZxing } from "react-zxing";
import axios from "axios";

const StudentMarkAttendance = () => {
  const { currentUser } = useSelector((state) => state.user);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [paused, setPaused] = useState(false); // pause decoding after one scan

  const handleDecoded = useCallback(
    async (text) => {
      if (paused) return;
      setPaused(true);
      setError(null);
      setResult(null);
      try {
        const baseURL = process.env.REACT_APP_BASE_URL || "";
        const url = `${baseURL}/api/attendance/mark`;
        const res = await axios.post(url, {
          qrCode: text,
          studentId: currentUser?._id,
        });
        setResult(res.data?.message || "Attendance marked");
      } catch (err) {
        const message =
          err?.response?.data?.message || err?.message || "Failed to mark attendance";
        setError(message);
      }
    },
    [currentUser?._id, paused]
  );

  const { ref } = useZxing({
    onDecodeResult(result) {
      const text = result.getText();
      handleDecoded(text);
    },
  });

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5">Scan QR to Mark Attendance</Typography>

      {!paused && (
        <Box sx={{ mt: 2 }}>
          <video ref={ref} style={{ width: "100%", maxWidth: 480, borderRadius: 8 }} />
        </Box>
      )}

      {result && (
        <Alert severity="success" sx={{ mt: 2 }}>
          {result}
        </Alert>
      )}
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {paused && (
        <Box sx={{ mt: 2 }}>
          <Button
            variant="outlined"
            onClick={() => {
              setResult(null);
              setError(null);
              setPaused(false);
            }}
          >
            Scan Again
          </Button>
        </Box>
      )}
    </Paper>
  );
};

export default StudentMarkAttendance;