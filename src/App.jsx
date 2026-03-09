import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from "./component/Navbar.jsx";
import './index.css'

import Destinations from "./pages/Destinations.jsx";
import Tours from "./pages/Tours.jsx";

import Contact from "./pages/Contact.jsx";
import Footer from "./component/Footer.jsx";
import Home from "./pages/Home.jsx";

function App() {


    return (
        <>

            <BrowserRouter>

                <Navbar/>

                <div className="pt-24">

                    <Routes>

                        <Route path="/" element={<Home/>}/>
                        <Route path="/destinations" element={<Destinations/>}/>
                        <Route path="/tours" element={<Tours/>}/>
                        
                        <Route path="/contact" element={<Contact/>}/>

                    </Routes>

                </div>
               <Footer/>
            </BrowserRouter>
        </>
    );


}

export default App
