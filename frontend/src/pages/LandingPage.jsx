import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-6 py-20 text-center bg-gradient-to-r from-blue-100 to-white">
          <motion.h1
            className="text-5xl font-bold text-blue-700 mb-4"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            🎓 Welcome to EduNavigator India
          </motion.h1>
          <motion.p
            className="text-lg text-gray-600 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Helping students discover the best colleges and schools across
            India. Search, compare, and save your favorites.
          </motion.p>

          <motion.div
            className="mt-8 flex justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <button
              onClick={() => navigate("/register")}
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
            >
              🚀 Get Started
            </button>
            <button
              onClick={() => navigate("/login")}
              className="border border-blue-600 text-blue-600 px-6 py-2 rounded-full hover:bg-blue-100 transition"
            >
              🔐 Login
            </button>
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-6 max-w-5xl mx-auto">
          <motion.h2
            className="text-3xl font-semibold text-center mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            🔍 Powerful Features
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                title: "Advanced Search",
                desc: "Search by name, course, city, or pincode.",
              },
              {
                title: "Smart Sorting",
                desc: "Sort by fees, rating, or distance using geolocation.",
              },
              {
                title: "User Dashboard",
                desc: "Save colleges and set preferences to personalize results.",
              },
            ].map((feat, i) => (
              <motion.div
                key={i}
                className="bg-gray-50 p-6 rounded-xl border shadow-sm"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-bold text-blue-600 mb-2">
                  {feat.title}
                </h3>
                <p className="text-gray-600">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 bg-blue-50 px-6">
          <motion.h2
            className="text-3xl font-semibold text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            ⚙️ How It Works
          </motion.h2>

          <div className="max-w-4xl mx-auto grid gap-10 md:grid-cols-3 text-center">
            {[
              {
                title: "1. Register",
                desc: "Create your account and login.",
              },
              {
                title: "2. Search & Compare",
                desc: "Use filters to find ideal colleges/schools.",
              },
              {
                title: "3. Save & Apply",
                desc: "Bookmark your favorites and apply directly.",
              },
            ].map((step, i) => (
              <motion.div
                key={i}
                className="bg-white p-6 rounded-xl border shadow-sm"
                whileHover={{ scale: 1.03 }}
              >
                <h4 className="text-lg font-bold text-blue-700 mb-2">
                  {step.title}
                </h4>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
