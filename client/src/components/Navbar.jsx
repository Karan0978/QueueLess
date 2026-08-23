import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    function updateUser() {
      const savedUser = localStorage.getItem("user");

      setUser(savedUser ? JSON.parse(savedUser) : null);
    }

    window.addEventListener("userChanged", updateUser);

    return () => {
      window.removeEventListener("userChanged", updateUser);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("user");
    

    setUser(null);

    window.dispatchEvent(new Event("userChanged"));

    navigate("/login");
  }

  const isStaff =
    user &&
    (user.role === "doctor" || user.role === "staff");

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">QueueLess</Link>
      </div>

      <div className="nav-links">

        <Link to="/">Home</Link>

        {/* Public navigation */}
        {!user && (
          <>
            <Link to="/doctors">Doctors</Link>
            <Link to="/about">About</Link>

            <Link to="/login">Login</Link>

            <Link
              to="/register"
              className="register-btn"
            >
              Register
            </Link>
          </>
        )}

        {/* Patient navigation */}
        {user && !isStaff && (
          <>
            <Link to="/doctors">Doctors</Link>
            <Link to="/about">About</Link>

            <Link to="/appointment">
              Appointment
            </Link>

            <Link to="/queue">
              My Queue
            </Link>

            <button
              onClick={handleLogout}
              className="register-btn"
            >
              Logout
            </button>
          </>
        )}

        {/* Doctor / Staff navigation */}
        {user && isStaff && (
          <>
            <Link to="/doctor-dashboard">
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="register-btn"
            >
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;