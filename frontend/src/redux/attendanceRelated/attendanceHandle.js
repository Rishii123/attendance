import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const startAttendanceSession = createAsyncThunk(
  "attendance/startSession",
  async (
    { classId, subjectId, teacherId, expiresIn = 120 },
    { rejectWithValue }
  ) => {
    try {
      // Use backend base URL to avoid calling the React dev server (3000)
      const baseURL = process.env.REACT_APP_BASE_URL || "";
      const url = `${baseURL}/api/attendance/session`;

      const res = await axios.post(url, {
        classId,
        subjectId,
        teacherId,
        expiresIn,
      });
      return res.data;
    } catch (err) {
      // Ensure we return a serializable payload
      const message =
        err?.response?.data?.message ||
        err?.response?.data ||
        err?.message ||
        "Request failed";
      return rejectWithValue({ message });
    }
  }
);
