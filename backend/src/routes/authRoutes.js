import express from "express";
// import protect from "../middleware/authMiddleware.js";
import protect from "../middleware/authMiddleware.js";

import {
  register,
  login,
  saveCollege,
  getSavedColleges,
  removeSavedCollege,
  me,
} from "../controllers/authController.js";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.post("/save/:id", protect, saveCollege);
router.get("/saved", protect, getSavedColleges); // GET all saved colleges
router.get("/me", protect, me); // GET current user profile
router.delete("/remove/:id", protect, removeSavedCollege); // DELETE a saved college
export default router;
