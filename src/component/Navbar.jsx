import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {

    const [open, setOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50">

            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

                
                <Link to="/" className="text-2xl font-bold text-green-600">
                    Clovesis
                    Travel
                </Link>

                
                <ul className="hidden md:flex gap-8 font-medium text-gray-700">

                    <Link to="/">
                        <li className="hover:text-blue-600">Home</li>
                    </Link>

                    <Link to="/destinations">
                        <li className="hover:text-blue-600">Destinations</li>
                    </Link>

                    <Link to="/tours">
                        <li className="hover:text-blue-600">Tour Packages</li>
                    </Link>

                    <Link to="/contact">
                        <li className="hover:text-blue-600">Contact</li>
                    </Link>

                </ul>

                
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>

            </div>

            
            {open && (
                <div className="md:hidden bg-white border-t">

                    <ul className="flex flex-col items-center gap-6 py-6 font-medium text-gray-700">

                        <Link to="/" onClick={() => setOpen(false)}>
                            <li>Home</li>
                        </Link>

                        <Link to="/destinations" onClick={() => setOpen(false)}>
                            <li>Destinations</li>
                        </Link>

                        <Link to="/tours" onClick={() => setOpen(false)}>
                            <li>Tour Packages</li>
                        </Link>

                        <Link to="/contact" onClick={() => setOpen(false)}>
                            <li>Contact</li>
                        </Link>

                    </ul>

                </div>
            )}

        </nav>
    );
}