import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                🎒 <span>Lost & Found</span>
            </div>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/report">Report Item</Link>
                <Link to="/lost-items">Lost Items</Link>
                <Link to="/found-items">Found Items</Link>
            </div>

            <div className="auth-buttons">
                <Link to="/login">
                    <button className="login-btn">Login</button>
                </Link>

                <Link to="/register">
                    <button className="register-btn">Register</button>
                </Link>
            </div>

        </nav>
    );
}

export default Navbar;