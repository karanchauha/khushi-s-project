import mongoose from "mongoose";
import dotenv from "dotenv";
import College from "../models/College.js";

dotenv.config();

// Sample colleges
const demoColleges = [
  {
    name: "Indian Institute of Technology Bombay",
    address: "Powai, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400076",
    type: "college",
    courses: ["Computer Science", "Mechanical", "Electrical"],
    fees: 220000,
    rating: 4.8,
    lat: 19.1334,
    lng: 72.9133,
    establishedYear: 1958,
    contact: "022-25722545",
  },
  {
    name: "Delhi Public School RK Puram",
    address: "Sector 12, RK Puram, New Delhi",
    city: "New Delhi",
    state: "Delhi",
    pincode: "110022",
    type: "school",
    courses: ["Science", "Commerce", "Arts"],
    fees: 85000,
    rating: 4.6,
    lat: 28.5616,
    lng: 77.1852,
    establishedYear: 1972,
    contact: "011-49115500",
  },
  {
    name: "St. Xavier’s College",
    address: "Mahapalika Marg, Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400001",
    type: "college",
    courses: ["Commerce", "Arts", "Science"],
    fees: 120000,
    rating: 4.5,
    lat: 18.9428,
    lng: 72.8274,
    establishedYear: 1869,
    contact: "022-22620661",
  },
  {
    name: "The Doon School",
    address: "Mall Road, Dehradun",
    city: "Dehradun",
    state: "Uttarakhand",
    pincode: "248001",
    type: "school",
    courses: ["Science", "Humanities"],
    fees: 500000,
    rating: 4.8,
    lat: 30.3256,
    lng: 78.0437,
    establishedYear: 1935,
    contact: "0135-2526400",
  },
];

// Seed function
const seedColleges = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await College.deleteMany();
    await College.insertMany(demoColleges);
    console.log("✅ Demo colleges inserted successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error inserting colleges:", err.message);
    process.exit(1);
  }
};

seedColleges();
