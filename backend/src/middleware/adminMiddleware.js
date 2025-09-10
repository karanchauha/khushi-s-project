// import User from "../models/User.js";
import User from "../models/user.js";

const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user);
    if (user && user.role === "admin") {
      next();
    } else {
      res.status(403).json({ message: "Access denied. Admins only." });
    }
  } catch {
    res.status(401).json({ message: "Not authorized" });
  }
};

export default isAdmin;
