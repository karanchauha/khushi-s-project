// import { useState } from "react";
// import API from "../services/api";

// const AddCollege = () => {
//   const [form, setForm] = useState({
//     name: "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",
//     type: "college",
//     courses: "",
//     fees: "",
//     rating: "",
//     lat: "",
//     lng: "",
//     establishedYear: "",
//     contact: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = { ...form, courses: form.courses.split(",") };
//     await API.post("/colleges", data);
//     alert("College added");
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Add College</h2>
//       {Object.keys(form).map((field) => (
//         <input
//           key={field}
//           placeholder={field}
//           value={form[field]}
//           onChange={(e) => setForm({ ...form, [field]: e.target.value })}
//         />
//       ))}
//       <button type="submit">Add</button>
//     </form>
//   );
// };

// export default AddCollege;

import { useState } from "react";
import API from "../services/api";
import { motion } from "framer-motion";

const AddCollege = () => {
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    type: "college",
    courses: "",
    fees: "",
    rating: "",
    lat: "",
    lng: "",
    establishedYear: "",
    contact: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const data = {
      ...form,
      courses: form.courses.split(",").map((c) => c.trim()),
    };
    try {
      await API.post("/colleges", data);
      alert("College added successfully!");
      setForm({
        name: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        type: "college",
        courses: "",
        fees: "",
        rating: "",
        lat: "",
        lng: "",
        establishedYear: "",
        contact: "",
      });
    } catch (error) {
      alert("Error adding college.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-10 max-w-3xl mx-auto">
      <motion.h2
        className="text-3xl font-semibold mb-6 text-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        ➕ Add a New College / School
      </motion.h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-6 rounded-xl shadow"
      >
        {Object.keys(form).map((field) => (
          <div key={field} className="flex flex-col">
            <label className="text-sm text-gray-600 capitalize mb-1">
              {field}
            </label>
            <input
              type={
                [
                  "fees",
                  "rating",
                  "lat",
                  "lng",
                  "pincode",
                  "establishedYear",
                ].includes(field)
                  ? "number"
                  : "text"
              }
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              placeholder={
                field === "courses" ? "e.g. Computer Science, Mechanical" : ""
              }
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
        ))}

        <div className="sm:col-span-2 mt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition duration-200"
          >
            {isSubmitting ? "Submitting..." : "Add College"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCollege;
