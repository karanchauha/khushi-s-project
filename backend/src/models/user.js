import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["student", "admin"], default: "student" },
  preferences: [String],
  savedColleges: [{ type: mongoose.Schema.Types.ObjectId, ref: "College" }],
});

// 🔐 Hash password before save
userSchema.pre("save", async function (next) {
  console.log("🔒 Hashing password...");
  if (!this.isModified("password")) return next();

  try {
    this.password = await bcrypt.hash(this.password, 10);
    console.log("✅ Password hashed:", this.password);
    next();
  } catch (err) {
    next(err);
  }
});

export default mongoose.model("User", userSchema);
