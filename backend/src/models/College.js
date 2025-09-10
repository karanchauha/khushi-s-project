import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema({
  name: String,
  address: String,
  city: String,
  state: String,
  pincode: String,
  type: { type: String, enum: ["school", "college"] },
  courses: [String],
  fees: Number,
  rating: Number,
  lat: Number,
  lng: Number,
  establishedYear: Number,
  contact: String,
});

export default mongoose.model("College", collegeSchema);
