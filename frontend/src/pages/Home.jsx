// import { useEffect, useState } from "react";
// import API from "../services/api"; // uses baseURL: http://localhost:3000/api
// import { Link } from "react-router-dom";

// const Home = () => {
//   const [colleges, setColleges] = useState([]);
//   const [query, setQuery] = useState("");

//   const fetchColleges = async () => {
//     try {
//       const res = await API.get(`/colleges?name=${query}`);
//       setColleges(res.data);
//     } catch (error) {
//       console.error("Error fetching colleges:", error);
//     }
//   };

//   useEffect(() => {
//     fetchColleges();
//   }, [query]);

//   return (
//     <div>
//       <h2>Search Colleges/Schools</h2>
//       <input
//         placeholder="Search by name..."
//         onChange={(e) => setQuery(e.target.value)}
//       />
//       {colleges.map((c) => (
//         <div key={c._id}>
//           <Link to={`/college/${c._id}`}>{c.name}</Link>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Home;

// *******************************************************************************************************
// import { useEffect, useState } from "react";
// import API from "../services/api";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// const Home = () => {
//   const [colleges, setColleges] = useState([]);
//   const [query, setQuery] = useState("");

//   const fetchColleges = async () => {
//     try {
//       const res = await API.get(`/colleges?name=${query}`);
//       setColleges(res.data);
//     } catch (error) {
//       console.error("Error fetching colleges:", error);
//     }
//   };

//   useEffect(() => {
//     fetchColleges();
//   }, [query]);

//   return (
//     <div className="min-h-screen bg-white text-gray-900 px-6 py-10 max-w-5xl mx-auto">
//       <motion.h2
//         className="text-3xl font-semibold mb-6 text-center"
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         🔍 Search Colleges / Schools
//       </motion.h2>

//       <motion.div
//         className="mb-8 flex justify-center"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.3 }}
//       >
//         <input
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder="Search by name..."
//           className="w-full max-w-md px-5 py-3 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
//         />
//       </motion.div>

//       <motion.div
//         className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
//         initial="hidden"
//         animate="visible"
//         variants={{
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//       >
//         {colleges.map((c) => (
//           <motion.div
//             key={c._id}
//             className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 hover:shadow-lg transition-shadow"
//             whileHover={{ scale: 1.03 }}
//             variants={{
//               hidden: { opacity: 0, y: 10 },
//               visible: { opacity: 1, y: 0 },
//             }}
//           >
//             <Link
//               to={`/college/${c._id}`}
//               className="block text-xl font-medium text-blue-600 hover:underline"
//             >
//               {c.name}
//             </Link>
//             <p className="text-sm text-gray-500 mt-1">
//               {c.city}, {c.state}
//             </p>
//           </motion.div>
//         ))}
//       </motion.div>
//     </div>
//   );
// };

// export default Home;
// *888888888888888888888888888888888888888888***************************************************************

// import { useEffect, useState } from "react";
// import API from "../services/api";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// const Home = () => {
//   const [colleges, setColleges] = useState([]);
//   const [query, setQuery] = useState("");
//   const [filters, setFilters] = useState({
//     type: "",
//     state: "",
//     city: "",
//     course: "",
//   });
//   const [sortBy, setSortBy] = useState("");

//   const fetchColleges = async () => {
//     try {
//       const params = {
//         name: query,
//         ...filters,
//         sort: sortBy,
//       };

//       const queryString = new URLSearchParams(params).toString();
//       const res = await API.get(`/colleges?${queryString}`);
//       setColleges(res.data);
//     } catch (error) {
//       console.error("Error fetching colleges:", error);
//     }
//   };

//   useEffect(() => {
//     fetchColleges();
//   }, [query, filters, sortBy]);

//   const handleFilterChange = (field, value) => {
//     setFilters((prev) => ({ ...prev, [field]: value }));
//   };

//   const sortOptions = [
//     { value: "", label: "None" },
//     { value: "name", label: "Name" },
//     { value: "rating", label: "Rating" },
//     { value: "fees", label: "Fees" },
//     { value: "establishedYear", label: "Established Year" },
//   ];
//   const courseOptions = [
//     "Computer Science",
//     "Physics",
//     "Biology",
//     "Mechanical",
//     "Aerospace",
//   ];
//   const cityOptions = ["Kanpur", "Bengaluru", "Mumbai", "Delhi"];
//   const stateOptions = ["Karnataka", "Uttar Pradesh", "Maharashtra", "Delhi"];
//   const typeOptions = ["college", "school"];

//   return (
//     <div className="min-h-screen bg-white text-gray-900 px-6 py-10 max-w-6xl mx-auto">
//       <motion.h2
//         className="text-3xl font-semibold mb-6 text-center"
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         🔍 Search Colleges / Schools
//       </motion.h2>

//       <div className="mb-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
//         <input
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder="Search by name..."
//           className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//         />

//         <select
//           onChange={(e) => handleFilterChange("type", e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           <option value="">All Types</option>
//           {typeOptions.map((t) => (
//             <option key={t} value={t}>
//               {t}
//             </option>
//           ))}
//         </select>

//         <select
//           onChange={(e) => handleFilterChange("state", e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           <option value="">All States</option>
//           {stateOptions.map((s) => (
//             <option key={s} value={s}>
//               {s}
//             </option>
//           ))}
//         </select>

//         <select
//           onChange={(e) => handleFilterChange("city", e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           <option value="">All Cities</option>
//           {cityOptions.map((c) => (
//             <option key={c} value={c}>
//               {c}
//             </option>
//           ))}
//         </select>

//         <select
//           onChange={(e) => handleFilterChange("course", e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           <option value="">All Courses</option>
//           {courseOptions.map((course) => (
//             <option key={course} value={course}>
//               {course}
//             </option>
//           ))}
//         </select>

//         <select
//           onChange={(e) => setSortBy(e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           {sortOptions.map((opt) => (
//             <option key={opt.value} value={opt.value}>
//               Sort: {opt.label}
//             </option>
//           ))}
//         </select>
//       </div>

//       <motion.div
//         className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
//         initial="hidden"
//         animate="visible"
//         variants={{
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//       >
//         {colleges.map((c) => (
//           <motion.div
//             key={c._id}
//             className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 hover:shadow-lg transition-shadow"
//             whileHover={{ scale: 1.03 }}
//             variants={{
//               hidden: { opacity: 0, y: 10 },
//               visible: { opacity: 1, y: 0 },
//             }}
//           >
//             <Link
//               to={`/college/${c._id}`}
//               className="block text-xl font-medium text-blue-600 hover:underline"
//             >
//               {c.name}
//             </Link>
//             <p className="text-sm text-gray-500">
//               {c.city}, {c.state}
//             </p>
//             <p className="text-sm text-gray-700 mt-1">
//               📚 {c.courses.join(", ")}
//             </p>
//             <p className="text-sm text-gray-600 mt-1">
//               💰 ₹{c.fees.toLocaleString()}
//             </p>
//             <p className="text-sm text-gray-600">
//               ⭐ {c.rating} | 🏫 {c.type}
//             </p>
//           </motion.div>
//         ))}
//       </motion.div>

//       {colleges.length === 0 && (
//         <p className="mt-10 text-center text-gray-500">No colleges found.</p>
//       )}
//     </div>
//   );
// };

// export default Home;
// 88888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888
// import { useEffect, useState } from "react";
// import API from "../services/api";
// import { Link, useNavigate } from "react-router-dom";

// const Home = () => {
//   const [colleges, setColleges] = useState([]);
//   const [query, setQuery] = useState("");
//   const navigate = useNavigate();

//   const fetchColleges = async () => {
//     try {
//       const res = await API.get(`/colleges?name=${query}`);
//       setColleges(res.data);
//     } catch (error) {
//       console.error("Error fetching colleges:", error);
//     }
//   };

//   useEffect(() => {
//     fetchColleges();
//   }, [query]);

//   return (
//     <div className="min-h-screen px-6 py-10 max-w-5xl mx-auto bg-white">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-semibold">Search Colleges / Schools</h2>
//         <button
//           onClick={() => navigate("/profile")}
//           className="text-sm bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700"
//         >
//           👤 Profile
//         </button>
//       </div>

//       {/* Search Input */}
//       <input
//         placeholder="Search by name..."
//         onChange={(e) => setQuery(e.target.value)}
//         className="w-full mb-6 px-4 py-2 border border-gray-300 rounded-md"
//       />

//       {/* College List */}
//       {colleges.map((c) => (
//         <div key={c._id} className="mb-2">
//           <Link
//             to={`/college/${c._id}`}
//             className="text-blue-600 hover:underline"
//           >
//             {c.name}
//           </Link>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Home;

// import { useEffect, useState } from "react";
// import API from "../services/api";
// import { Link, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// const Home = () => {
//   const [colleges, setColleges] = useState([]);
//   const [query, setQuery] = useState("");
//   const [filters, setFilters] = useState({
//     type: "",
//     state: "",
//     city: "",
//     course: "",
//   });
//   const [sortBy, setSortBy] = useState("");

//   const navigate = useNavigate();

//   const fetchColleges = async () => {
//     try {
//       const params = {
//         name: query,
//         ...filters,
//         sort: sortBy,
//       };

//       const queryString = new URLSearchParams(params).toString();
//       const res = await API.get(`/colleges?${queryString}`);
//       setColleges(res.data);
//     } catch (error) {
//       console.error("Error fetching colleges:", error);
//     }
//   };

//   useEffect(() => {
//     fetchColleges();
//   }, [query, filters, sortBy]);

//   const handleFilterChange = (field, value) => {
//     setFilters((prev) => ({ ...prev, [field]: value }));
//   };

//   const sortOptions = [
//     { value: "", label: "None" },
//     { value: "name", label: "Name" },
//     { value: "rating", label: "Rating" },
//     { value: "fees", label: "Fees" },
//     { value: "establishedYear", label: "Established Year" },
//   ];
//   const courseOptions = [
//     "Computer Science",
//     "Physics",
//     "Biology",
//     "Mechanical",
//     "Aerospace",
//   ];
//   const cityOptions = ["Kanpur", "Bengaluru", "Mumbai", "Delhi"];
//   const stateOptions = ["Karnataka", "Uttar Pradesh", "Maharashtra", "Delhi"];
//   const typeOptions = ["college", "school"];

//   return (
//     <div className="min-h-screen bg-white text-gray-900 px-6 py-10 max-w-6xl mx-auto">
//       {/* Header with Profile Button */}
//       {/* <div className="flex justify-between items-center mb-6">
//         <motion.h2
//           className="text-3xl font-semibold"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           🔍 Search Colleges / Schools
//         </motion.h2>

//         <motion.button
//           onClick={() => navigate("/profile")}
//           className="bg-blue-600 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-700 transition"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.4 }}
//         >
//           👤 Profile
//         </motion.button>
//       </div> */}
//       <div className="flex justify-between items-center mb-6">
//         <motion.h2
//           className="text-3xl font-semibold"
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           🔍 Search Colleges / Schools
//         </motion.h2>

//         <div className="flex space-x-2">
//           {/* <motion.button
//             onClick={() => navigate("/add")}
//             className="bg-blue-600 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-700 transition"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4 }}
//           >
//             ➕ Add College/School
//           </motion.button> */}

//           <motion.button
//             onClick={() => navigate("/profile")}
//             className="bg-blue-600 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-700 transition"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.6 }}
//           >
//             👤 Profile
//           </motion.button>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="mb-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
//         <input
//           type="text"
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           placeholder="Search by name..."
//           className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
//         />

//         <select
//           onChange={(e) => handleFilterChange("type", e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           <option value="">All Types</option>
//           {typeOptions.map((t) => (
//             <option key={t} value={t}>
//               {t}
//             </option>
//           ))}
//         </select>

//         <select
//           onChange={(e) => handleFilterChange("state", e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           <option value="">All States</option>
//           {stateOptions.map((s) => (
//             <option key={s} value={s}>
//               {s}
//             </option>
//           ))}
//         </select>

//         <select
//           onChange={(e) => handleFilterChange("city", e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           <option value="">All Cities</option>
//           {cityOptions.map((c) => (
//             <option key={c} value={c}>
//               {c}
//             </option>
//           ))}
//         </select>

//         <select
//           onChange={(e) => handleFilterChange("course", e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           <option value="">All Courses</option>
//           {courseOptions.map((course) => (
//             <option key={course} value={course}>
//               {course}
//             </option>
//           ))}
//         </select>

//         <select
//           onChange={(e) => setSortBy(e.target.value)}
//           className="px-4 py-2 border border-gray-300 rounded-md"
//         >
//           {sortOptions.map((opt) => (
//             <option key={opt.value} value={opt.value}>
//               Sort: {opt.label}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* College List */}
//       <motion.div
//         className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
//         initial="hidden"
//         animate="visible"
//         variants={{
//           visible: { transition: { staggerChildren: 0.1 } },
//         }}
//       >
//         {colleges.map((c) => (
//           <motion.div
//             key={c._id}
//             className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 hover:shadow-lg transition-shadow"
//             whileHover={{ scale: 1.03 }}
//             variants={{
//               hidden: { opacity: 0, y: 10 },
//               visible: { opacity: 1, y: 0 },
//             }}
//           >
//             <Link
//               to={`/college/${c._id}`}
//               className="block text-xl font-medium text-blue-600 hover:underline"
//             >
//               {c.name}
//             </Link>
//             <p className="text-sm text-gray-500">
//               {c.city}, {c.state}
//             </p>
//             <p className="text-sm text-gray-700 mt-1">
//               📚 {c.courses.join(", ")}
//             </p>
//             <p className="text-sm text-gray-600 mt-1">
//               💰 ₹{c.fees.toLocaleString()}
//             </p>
//             <p className="text-sm text-gray-600">
//               ⭐ {c.rating} | 🏫 {c.type}
//             </p>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* Empty State */}
//       {colleges.length === 0 && (
//         <p className="mt-10 text-center text-gray-500">No colleges found.</p>
//       )}
//     </div>
//   );
// };

// export default Home;

import { useEffect, useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const [colleges, setColleges] = useState([]);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    type: "",
    state: "",
    city: "",
    course: "",
  });
  const [sortBy, setSortBy] = useState("");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const res = await API.get("/auth/me");
      setUser(res.data);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  const fetchColleges = async () => {
    try {
      const params = {
        name: query,
        ...filters,
        sort: sortBy,
      };

      const queryString = new URLSearchParams(params).toString();
      const res = await API.get(`/colleges?${queryString}`);
      setColleges(res.data);
    } catch (error) {
      console.error("Error fetching colleges:", error);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchColleges();
  }, [query, filters, sortBy]);

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const sortOptions = [
    { value: "", label: "None" },
    { value: "name", label: "Name" },
    { value: "rating", label: "Rating" },
    { value: "fees", label: "Fees" },
    { value: "establishedYear", label: "Established Year" },
  ];
  const courseOptions = [
    "Computer Science",
    "Physics",
    "Biology",
    "Mechanical",
    "Aerospace",
  ];
  const cityOptions = ["Kanpur", "Bengaluru", "Mumbai", "Delhi"];
  const stateOptions = ["Karnataka", "Uttar Pradesh", "Maharashtra", "Delhi"];
  const typeOptions = ["college", "school"];

  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-10 max-w-6xl mx-auto">
      {/* Header with Profile and Add Buttons */}
      <div className="flex justify-between items-center mb-6">
        <motion.h2
          className="text-3xl font-semibold"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🔍 Search Colleges / Schools
        </motion.h2>

        <div className="flex space-x-2">
          {user?.role === "admin" && (
            <motion.button
              onClick={() => navigate("/add")}
              className="bg-green-600 text-white text-sm px-4 py-2 rounded-full hover:bg-green-700 transition"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              ➕ Add College/School
            </motion.button>
          )}

          <motion.button
            onClick={() => navigate("/profile")}
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-full hover:bg-blue-700 transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            👤 Profile
          </motion.button>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name..."
          className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        />

        <select
          onChange={(e) => handleFilterChange("type", e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">All Types</option>
          {typeOptions.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => handleFilterChange("state", e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">All States</option>
          {stateOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => handleFilterChange("city", e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">All Cities</option>
          {cityOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => handleFilterChange("course", e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="">All Courses</option>
          {courseOptions.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>

        <select
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              Sort: {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* College List */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.1 } },
        }}
      >
        {colleges.map((c) => (
          <motion.div
            key={c._id}
            className="bg-white border border-gray-200 shadow-sm rounded-xl p-4 hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.03 }}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <Link
              to={`/college/${c._id}`}
              className="block text-xl font-medium text-blue-600 hover:underline"
            >
              {c.name}
            </Link>
            <p className="text-sm text-gray-500">
              {c.city}, {c.state}
            </p>
            <p className="text-sm text-gray-700 mt-1">
              📚 {c.courses.join(", ")}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              💰 ₹{c.fees.toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">
              ⭐ {c.rating} | 🏫 {c.type}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {colleges.length === 0 && (
        <p className="mt-10 text-center text-gray-500">No colleges found.</p>
      )}
    </div>
  );
};

export default Home;
