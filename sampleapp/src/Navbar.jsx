import { Link } from "react-router-dom";

function Navbar(){
    return(
        <>

        <nav className="navbar navbar-expand-md bg-dark navbar-dark ">
            <ul className="navbar-nav">
                <li className="nav-item">
                    <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item" >
                    <Link className="nav-link" to="/about">About</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/services">Services</Link>
                </li>

                <li className="nav-item">
                    <Link className="nav-link" to="/contact">Contact</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/gallery">Gallery</Link>
                </li>
            </ul>

        </nav>
        </>
    )
}

export default Navbar;