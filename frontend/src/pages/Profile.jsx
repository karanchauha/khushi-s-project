import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [savedColleges, setSavedColleges] = useState([]);

  // Fetch user and saved colleges
  const fetchUser = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data);

      const saved = await API.get("/auth/saved");
      setSavedColleges(saved.data);
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // Remove saved college
  const handleRemove = async (collegeId) => {
    try {
      await API.delete(`/auth/remove/${collegeId}`);
      setSavedColleges((prev) =>
        prev.filter((college) => college._id !== collegeId)
      );
    } catch (err) {
      console.error("Failed to remove college:", err);
    }
  };

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading profile...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-white px-6 py-10 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-md"
      >
        {/* Profile Header */}
        <div className="mb-6 border-b pb-4">
          <h2 className="text-3xl font-semibold mb-2">👤 User Profile</h2>
          <div className="space-y-1 text-gray-700 text-sm sm:text-base">
            <p>
              <span className="font-medium">Name:</span> {user.name}
            </p>
            <p>
              <span className="font-medium">Email:</span> {user.email}
            </p>
          </div>
        </div>

        {/* Saved Colleges Section */}
        <div>
          <h3 className="text-xl font-semibold mb-3">💾 Saved Colleges</h3>

          {savedColleges.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {savedColleges.map((college) => (
                <motion.div
                  key={college._id}
                  whileHover={{ scale: 1.03 }}
                  className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-start mb-1">
                    <Link
                      to={`/college/${college._id}`}
                      className="text-lg font-medium text-blue-600 hover:underline"
                    >
                      {college.name}
                    </Link>
                    <button
                      onClick={() => handleRemove(college._id)}
                      className="text-sm text-red-500 hover:text-red-700"
                      title="Remove"
                    >
                      ❌
                    </button>
                  </div>

                  <p className="text-sm text-gray-600">
                    {college.city}, {college.state}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    📚 {college.courses.join(", ")}
                  </p>
                  <p className="text-sm text-gray-500">
                    ⭐ {college.rating} | 💰 ₹{college.fees.toLocaleString()}
                  </p>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No saved colleges yet.</p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
