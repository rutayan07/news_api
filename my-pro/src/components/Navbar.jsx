import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = ({ isActive }) =>
    `px-4 py-2 rounded ${
      isActive ? "bg-blue-500 text-white" : "text-gray-700"
    } hover:bg-blue-400 hover:text-white`;

  return (
    <nav className="bg-white shadow-md p-4 flex flex-wrap gap-3 justify-center">
      <NavLink to="/" className={linkStyle}>Dashboard</NavLink>
      <NavLink to="/world" className={linkStyle}>World</NavLink>
      <NavLink to="/national" className={linkStyle}>National</NavLink>
      <NavLink to="/odisha" className={linkStyle}>Odisha</NavLink>
      <NavLink to="/tech" className={linkStyle}>Tech</NavLink>
      <NavLink to="/science" className={linkStyle}>Science</NavLink>
    </nav>
  );
};

export default Navbar;