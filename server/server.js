import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import UserSession from "./models/UserSession.js";

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 MongoDB Connection
mongoose.connect("mongodb+srv://MadPhoenixOp:mongodb01032004@cluster0.4puabr0.mongodb.net/")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));


// 🚀 API Route
app.get("/attendance/:username", async (req, res) => {
  const { username } = req.params;
  const { from, to } = req.query;

  try {
    let query = {};

    // 👤 Normal user
    if (username !== "aryandevtyagi3@gmail.com") {
      query.username = username;
    }

    // ✅ Correct date filter
    if (from && to) {
      const fromDate = new Date(from);
      const toDate = new Date(to);

      // 🔥 include full day
      toDate.setHours(23, 59, 59, 999);

      query.joinTime = {
        $gte: fromDate,
        $lte: toDate
      };
    }

    console.log("QUERY:", query); // 🧠 DEBUG

    const data = await UserSession.find(query);

    if (!data.length) {
      return res.status(404).json({ message: "No data found" });
    }

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// 🟢 Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});