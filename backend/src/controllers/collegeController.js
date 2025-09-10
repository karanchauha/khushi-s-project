// import College from "../models/College.js";
// import calculateDistance from "../utils/calculateDistance.js";

// export const getColleges = async (req, res) => {
//   const { name, city, state, course, type, sort, lat, lng } = req.query;
//   const filter = {};

//   if (name) filter.name = { $regex: name, $options: "i" };
//   if (city) filter.city = { $regex: city, $options: "i" };
//   if (state) filter.state = { $regex: state, $options: "i" };
//   if (type) filter.type = type;
//   if (course) filter.courses = course;

//   try {
//     let colleges = await College.find(filter);

//     if (lat && lng) {
//       colleges = colleges.map((c) => ({
//         ...c.toObject(),
//         distance: calculateDistance(lat, lng, c.lat, c.lng),
//       }));
//     }

//     if (sort === "fees_asc") colleges.sort((a, b) => a.fees - b.fees);
//     if (sort === "fees_desc") colleges.sort((a, b) => b.fees - a.fees);
//     if (sort === "rating") colleges.sort((a, b) => b.rating - a.rating);
//     if (sort === "distance") colleges.sort((a, b) => a.distance - b.distance);

//     res.json(colleges);
//   } catch {
//     res.status(500).json({ message: "Error retrieving colleges" });
//   }
// };

// export const getCollegeById = async (req, res) => {
//   try {
//     const college = await College.findById(req.params.id);
//     if (!college) return res.status(404).json({ message: "Not found" });
//     res.json(college);
//   } catch {
//     res.status(500).json({ message: "Error retrieving college" });
//   }
// };

import College from "../models/College.js";
import calculateDistance from "../utils/calculateDistance.js";

// @desc Get all colleges with search, filter, sort, and geolocation
// @route GET /api/colleges
// @access Public
export const getColleges = async (req, res) => {
  const { name, city, state, course, type, sort, lat, lng } = req.query;
  const filter = {};

  if (name) filter.name = { $regex: name, $options: "i" };
  if (city) filter.city = { $regex: city, $options: "i" };
  if (state) filter.state = { $regex: state, $options: "i" };
  if (type) filter.type = type;
  if (course) filter.courses = course;

  try {
    let colleges = await College.find(filter);

    // Add distance field if location is provided
    if (lat && lng) {
      colleges = colleges.map((c) => ({
        ...c.toObject(),
        distance: calculateDistance(lat, lng, c.lat, c.lng),
      }));
    }

    // Apply sorting
    if (sort === "fees_asc") colleges.sort((a, b) => a.fees - b.fees);
    if (sort === "fees_desc") colleges.sort((a, b) => b.fees - a.fees);
    if (sort === "rating") colleges.sort((a, b) => b.rating - a.rating);
    if (sort === "distance") colleges.sort((a, b) => a.distance - b.distance);

    res.json(colleges);
  } catch {
    res.status(500).json({ message: "Error retrieving colleges" });
  }
};

// @desc Get single college by ID
// @route GET /api/colleges/:id
// @access Public
export const getCollegeById = async (req, res) => {
  try {
    const college = await College.findById(req.params.id);
    if (!college) return res.status(404).json({ message: "College not found" });
    res.json(college);
  } catch {
    res.status(500).json({ message: "Error retrieving college" });
  }
};

// @desc Create a new college (admin only)
// @route POST /api/colleges
// @access Private/Admin
export const createCollege = async (req, res) => {
  try {
    const college = await College.create(req.body);
    res.status(201).json(college);
  } catch (err) {
    res.status(400).json({
      message: "College creation failed",
      error: err.message,
    });
  }
};
