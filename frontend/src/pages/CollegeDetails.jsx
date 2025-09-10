// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../services/api";

// const CollegeDetails = () => {
//   const { id } = useParams();
//   const [college, setCollege] = useState(null);

//   useEffect(() => {
//     API.get(`/colleges/${id}`).then((res) => setCollege(res.data));
//   }, [id]);

//   if (!college) return <div>Loading...</div>;

//   return (
//     <div>
//       <h2>{college.name}</h2>
//       <p>{college.address}</p>
//       <p>
//         {college.city}, {college.state} - {college.pincode}
//       </p>
//       <p>Type: {college.type}</p>
//       <p>Courses: {college.courses.join(", ")}</p>
//       <p>Fees: ₹{college.fees}</p>
//       <p>Rating: {college.rating}</p>
//       <p>Established: {college.establishedYear}</p>
//       <p>Contact: {college.contact}</p>
//     </div>
//   );
// };

// export default CollegeDetails;

// import { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import API from "../services/api";
// import { motion } from "framer-motion";

// const CollegeDetails = () => {
//   const { id } = useParams();
//   const [college, setCollege] = useState(null);

//   useEffect(() => {
//     API.get(`/colleges/${id}`).then((res) => setCollege(res.data));
//   }, [id]);

//   if (!college)
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-gray-600 text-lg">Loading college details...</p>
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-white px-6 py-10 max-w-4xl mx-auto">
//       <motion.div
//         className="mb-6"
//         initial={{ opacity: 0, x: -10 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         <Link to="/" className="text-blue-600 hover:underline text-sm">
//           ← Back to Search
//         </Link>
//       </motion.div>

//       <motion.div
//         className="bg-gray-50 rounded-xl shadow p-6"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <h2 className="text-3xl font-semibold text-gray-800 mb-4">
//           {college.name}
//         </h2>

//         <div className="space-y-2 text-gray-700">
//           <p className="text-sm">{college.address}</p>
//           <p className="text-sm">
//             {college.city}, {college.state} - {college.pincode}
//           </p>
//           <p className="text-sm">
//             📘 Type: <span className="font-medium">{college.type}</span>
//           </p>
//           <p className="text-sm">🎓 Courses: {college.courses.join(", ")}</p>
//           <p className="text-sm">💰 Fees: ₹{college.fees.toLocaleString()}</p>
//           <p className="text-sm">⭐ Rating: {college.rating}/5</p>
//           <p className="text-sm">
//             📅 Established: {college.establishedYear || "N/A"}
//           </p>
//           <p className="text-sm">📞 Contact: {college.contact || "N/A"}</p>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default CollegeDetails;

// 789666666666666666666666666666666666696666666666666666666666666666666666666666663

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import { motion } from "framer-motion";

const CollegeDetails = () => {
  const { id } = useParams();
  const [college, setCollege] = useState(null);

  useEffect(() => {
    API.get(`/colleges/${id}`).then((res) => setCollege(res.data));
  }, [id]);

  const handleSave = async () => {
    try {
      await API.post(`/auth/save/${college._id}`);
      alert("College saved!");
    } catch (error) {
      console.error("Error saving college:", error);
      alert("Failed to save the college.");
    }
  };

  if (!college)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading college details...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-white px-6 py-10 max-w-4xl mx-auto">
      <motion.div
        className="mb-6"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" className="text-blue-600 hover:underline text-sm">
          ← Back to Search
        </Link>
      </motion.div>

      <motion.div
        className="bg-gray-50 rounded-xl shadow p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex justify-between items-start">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            {college.name}
          </h2>
          <button
            onClick={handleSave}
            className="text-red-500 hover:text-red-600 text-xl"
            title="Save this college"
          >
            ❤️ Save
          </button>
        </div>

        <div className="space-y-2 text-gray-700">
          <p className="text-sm">{college.address}</p>
          <p className="text-sm">
            {college.city}, {college.state} - {college.pincode}
          </p>
          <p className="text-sm">
            📘 Type: <span className="font-medium">{college.type}</span>
          </p>
          <p className="text-sm">🎓 Courses: {college.courses.join(", ")}</p>
          <p className="text-sm">💰 Fees: ₹{college.fees.toLocaleString()}</p>
          <p className="text-sm">⭐ Rating: {college.rating}/5</p>
          <p className="text-sm">
            📅 Established: {college.establishedYear || "N/A"}
          </p>
          <p className="text-sm">📞 Contact: {college.contact || "N/A"}</p>
        </div>
      </motion.div>
    </div>
  );
};

export default CollegeDetails;
