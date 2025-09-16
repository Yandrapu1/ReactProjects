import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";

import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Gallery from "./Gallery";
import Contact from "./Contact";


function App(){
    return(
        <>
        <BrowserRouter>
        <Navbar />
        <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="about" element={<About/>}></Route>
            <Route path="services" element={<Services/>}></Route>
            <Route path="gallery" element={<Gallery/>}></Route>
            <Route path="contact" element={<Contact/>}></Route>
        </Routes>
        </BrowserRouter>
        </>
    )
}
export default App;