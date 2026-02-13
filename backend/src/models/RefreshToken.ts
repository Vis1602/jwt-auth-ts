import mongoose from "mongoose";

const refreshTokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  token: { type: String },
  expiresAt: { type: Date },
});

export const RefreshToken = mongoose.model("RefreshToken", refreshTokenSchema);
