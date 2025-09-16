const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const attendanceRoutes = require("./routes/attendanceRoutes.js");
const mainRoutes = require("./routes/route.js");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use("/api/attendance", attendanceRoutes);
app.use("/api", mainRoutes);

// connect DB
mongoose
  .connect(process.env.MONGO_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.error(err));
