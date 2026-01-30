import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <div className="font-bold text-lg text-gray-800">
                    Brandname
                </div>

                <nav className="hidden md:flex gap-8 text-lg font-medium text-gray-600 ml-auto">
                    <NavLink to="/" end className={({ isActive }) => isActive ? "text-green-800 border-b-2 border-green-800" : "hover:text-green-800"}>Home</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "text-green-800 border-b-2 border-green-800" : "hover:text-green-800"}>About Us</NavLink>
                    <NavLink to="/academics" className={({ isActive }) => isActive ? "text-green-800 border-b-2 border-green-800" : "hover:text-green-800"}>Academics</NavLink>
                    <NavLink to="/notice" className={({ isActive }) => isActive ? "text-green-800 border-b-2 border-green-800" : "hover:text-green-800"}>Notice</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? "text-green-800 border-b-2 border-green-800" : "hover:text-green-800"}>Contact</NavLink>
                </nav>

                <Link to="/login">
                    <button className="bg-green-800 text-white px-4 py-2 rounded-md text-sm ml-6 cursor-pointer">
                        Log In
                    </button>
                </Link>
            </div>
        </header>
    )
}