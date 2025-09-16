import { createSlice } from "@reduxjs/toolkit";
import { startAttendanceSession } from "./attendanceHandle";

const attendanceSlice = createSlice({
  name: "attendance",
  initialState: {
    loading: false,
    session: null,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(startAttendanceSession.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(startAttendanceSession.fulfilled, (state, action) => {
        state.loading = false;
        state.session = action.payload;
      })
      .addCase(startAttendanceSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to start session";
      });
  }
});

export default attendanceSlice.reducer;
