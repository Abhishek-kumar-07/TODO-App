import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between shadow-2xl">
      <h1 className="font-bold text-xl">
        Todo App
      </h1>

      <div className="space-x-4">
        <Link to="/">Home</Link>

        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;