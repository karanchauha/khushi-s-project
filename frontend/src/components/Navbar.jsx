import { Link } from "react-router-dom";

const Navbar = () => (
  <header className="px-6 py-4 flex justify-between items-center shadow-sm bg-white">
    <Link to="/" className="text-2xl font-bold text-blue-600">
      EduNavigator 🇮🇳
    </Link>
    <nav className="space-x-4">
      <Link to="/login" className="text-sm text-gray-700 hover:text-blue-600">
        Login
      </Link>
      <Link
        to="/register"
        className="text-sm text-gray-700 hover:text-blue-600"
      >
        Register
      </Link>
    </nav>
  </header>
);

export default Navbar;
