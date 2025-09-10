import jwt from "jsonwebtoken";
import User from "../models/user.js";

// const protect = (req, res, next) => {
//   const token = req.headers.authorization?.split(" ")[1];
//   if (!token) return res.status(401).json({ message: "No token provided" });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded.id;
//     next();
//   } catch {
//     return res
//       .status(401)
//       .json({ message: "Invalid token", error: "Unauthorized access" });
//   }
// };

// export default protect;

const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      console.log("❌ No token provided");
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token decoded:", decoded);

    const foundUser = await User.findById(decoded.id); // ✅ FIXED here
    console.log("🔍 Fetched user from DB:", foundUser);

    if (!foundUser) {
      console.log("❌ No user found for decoded.id:", decoded.id);
      return res.status(401).json({ message: "User not found" });
    }

    req.user = foundUser;
    next();
  } catch (err) {
    console.log("❌ JWT verify failed:", err.message);
    return res
      .status(401)
      .json({ message: "Unauthorized", error: err.message });
  }
};

export default protect;
