import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({ name, email, password });

    const token = generateToken(user._id);
    res.status(201).json({ token, user });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Register error", error: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || !user.password)
      return res.status(400).json({ message: "Invalid credentials" });

    console.log("User Found:", user); // 🐞 Debug

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password Match:", isMatch); // 🐞 Debug

    if (!isMatch)
      return res
        .status(400)
        .json({ message: "Invalid credentials", error: "Incorrect password" });

    const token = generateToken(user._id);
    res.json({ token, user });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Login error", error: error.message });
  }
};

export const getSavedColleges = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("savedColleges");
    res.json(user.savedColleges);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch saved colleges" });
  }
};

export const saveCollege = async (req, res) => {
  try {
    const collegeId = req.params.id;
    // console.log(collegeId);
    // console.log(user._id);
    if (!req.user)
      return res.status(401).json({ message: "User not authenticated" });

    const userId = req.user._id;
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    // Prevent duplicate saves
    if (!user.savedColleges.includes(collegeId)) {
      user.savedColleges.push(collegeId);
      await user.save();
    }

    res
      .status(200)
      .json({ message: "College saved", saved: user.savedColleges });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

export const removeSavedCollege = async (req, res) => {
  try {
    const collegeId = req.params.id;
    if (!req.user)
      return res.status(401).json({ message: "User not authenticated" });

    const userId = req.user._id;
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    // Remove college from savedColleges
    user.savedColleges = user.savedColleges.filter(
      (id) => id.toString() !== collegeId
    );
    await user.save();

    res
      .status(200)
      .json({ message: "College removed", saved: user.savedColleges });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

export const me = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    console.error("Error fetching user:", err);
    res
      .status(500)
      .json({ message: "Failed to fetch user", error: err.message });
  }
};
