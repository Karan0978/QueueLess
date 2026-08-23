import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Queue from "./pages/Queue";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Appointment from "./pages/Appointment";
import DoctorDashboard from "./pages/DoctorDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/queue" element={<Queue />} /> 
        <Route
  path="/doctor-dashboard"
  element={<DoctorDashboard />}
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;