// import express from "express";
// import {
//   getColleges,
//   getCollegeById,
// } from "../controllers/collegeController.js";

// const router = express.Router();
// router.get("/", getColleges);
// router.get("/:id", getCollegeById);

// export default router;

import express from "express";
import {
  getColleges,
  getCollegeById,
  createCollege,
} from "../controllers/collegeController.js";

import protect from "../middleware/authMiddleware.js";
import isAdmin from "../middleware/adminMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getColleges);
router.get("/:id", getCollegeById);

// Protected route for admin to create a college
router.post("/", protect, isAdmin, createCollege);

export default router;
