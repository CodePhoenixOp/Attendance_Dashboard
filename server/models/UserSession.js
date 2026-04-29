import mongoose from "mongoose";

const userSessionSchema = new mongoose.Schema({
  username: String,
  roomId: String,
  joinTime: Date,
  leaveTime: Date,
  duration: Number,
  date: String
});

export default mongoose.model("UserSession", userSessionSchema);