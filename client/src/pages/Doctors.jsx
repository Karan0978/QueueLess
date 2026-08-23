import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Doctors() {
  const navigate = useNavigate();

  const doctors = [
    {
      id: 1,
      name: "Dr. Raj Sharma",
      specialty: "General Physician",
      experience: "8 years",
      availability: "Available Today",
      icon: "👨‍⚕️",
      rating: "4.8/5",
      specialization: "General Medicine",
    },
    {
      id: 2,
      name: "Dr. Neha Kapoor",
      specialty: "Cardiologist",
      experience: "10 years",
      availability: "Available Today",
      icon: "👩‍⚕️",
      rating: "4.9/5",
      specialization: "Heart & Cardiovascular Care",
    },
    {
      id: 3,
      name: "Dr. Amit Verma",
      specialty: "Dermatologist",
      experience: "7 years",
      availability: "Available Tomorrow",
      icon: "👨‍⚕️",
      rating: "4.7/5",
      specialization: "Skin & Hair Care",
    },
    {
      id: 4,
      name: "Dr. Priya Singh",
      specialty: "Orthopedic",
      experience: "9 years",
      availability: "Available Today",
      icon: "👩‍⚕️",
      rating: "4.8/5",
      specialization: "Bones & Joint Care",
    },
  ];

  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const specialties = [
    "All",
    ...new Set(doctors.map((doctor) => doctor.specialty)),
  ];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(search.toLowerCase());

    const matchesSpecialty =
      specialty === "All" ||
      doctor.specialty === specialty;

    return matchesSearch && matchesSpecialty;
  });

  function handleBookAppointment(doctor) {
    localStorage.setItem(
      "selectedDoctor",
      JSON.stringify(doctor)
    );

    navigate("/appointment");
  }

  function handleViewProfile(doctor) {
    setSelectedDoctor(doctor);
  }

  function closeProfile() {
    setSelectedDoctor(null);
  }

  return (
    <main className="doctors-page">

      {/* HEADER */}
      <section className="doctors-hero">
        <p className="section-label">
          OUR MEDICAL TEAM
        </p>

        <h1>Find the Right Doctor</h1>

        <p>
          Choose a doctor based on their specialty,
          experience, and availability.
        </p>
      </section>

      {/* SEARCH + FILTER */}
      <section className="doctor-controls">

        <input
          type="text"
          placeholder="Search doctor or specialty..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="doctor-search"
        />

        <select
          value={specialty}
          onChange={(event) => setSpecialty(event.target.value)}
          className="doctor-filter"
        >
          {specialties.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </section>

      {/* DOCTOR CARDS */}
      <section className="doctors-grid">

        {filteredDoctors.length === 0 ? (
          <div className="no-doctors">
            <h2>No doctors found</h2>

            <p>
              Try searching for another doctor or specialty.
            </p>
          </div>
        ) : (
          filteredDoctors.map((doctor) => (
            <div
              className="doctor-card"
              key={doctor.id}
            >

              <div className="doctor-avatar">
                {doctor.icon}
              </div>

              <div className="doctor-info">

                <h2>{doctor.name}</h2>

                <p className="doctor-specialty">
                  {doctor.specialty}
                </p>

                <p className="doctor-experience">
                  {doctor.experience} experience
                </p>

                <p className="doctor-availability">
                  ● {doctor.availability}
                </p>

              </div>

              <div className="doctor-actions">

                {/* VIEW PROFILE */}
                <button
                  className="secondary-btn"
                  onClick={() =>
                    handleViewProfile(doctor)
                  }
                >
                  View Profile
                </button>

                {/* BOOK APPOINTMENT */}
                <button
                  className="primary-btn"
                  onClick={() =>
                    handleBookAppointment(doctor)
                  }
                >
                  Book Appointment
                </button>

              </div>

            </div>
          ))
        )}

      </section>

      {/* BOTTOM CTA */}
      <section className="doctors-cta">

        <p className="section-label">
          QUEUELESS
        </p>

        <h1>
          Your health. Your time.
        </h1>

        <p>
          Choose your doctor and book your appointment
          without unnecessary waiting.
        </p>

      </section>

      {/* =========================================
          DOCTOR PROFILE MODAL
      ========================================= */}

      {selectedDoctor && (
        <div
          className="doctor-modal-overlay"
          onClick={closeProfile}
        >

          <div
            className="doctor-profile-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* CLOSE BUTTON */}
            <button
              className="doctor-modal-close"
              onClick={closeProfile}
            >
              ×
            </button>

            {/* DOCTOR ICON */}
            <div className="profile-avatar">
              {selectedDoctor.icon}
            </div>

            {/* DOCTOR NAME */}
            <h2>
              {selectedDoctor.name}
            </h2>

            <p className="profile-specialty">
              {selectedDoctor.specialty}
            </p>

            {/* PROFILE DETAILS */}
            <div className="profile-details">

              <div className="profile-detail">
                <span>👨‍⚕️</span>
                <div>
                  <strong>Experience</strong>
                  <p>
                    {selectedDoctor.experience}
                  </p>
                </div>
              </div>

              <div className="profile-detail">
                <span>🏥</span>
                <div>
                  <strong>Availability</strong>
                  <p>
                    {selectedDoctor.availability}
                  </p>
                </div>
              </div>

              <div className="profile-detail">
                <span>⭐</span>
                <div>
                  <strong>Rating</strong>
                  <p>
                    {selectedDoctor.rating}
                  </p>
                </div>
              </div>

              <div className="profile-detail">
                <span>🩺</span>
                <div>
                  <strong>Specialization</strong>
                  <p>
                    {selectedDoctor.specialization}
                  </p>
                </div>
              </div>

            </div>

            {/* BOOK APPOINTMENT */}
            <button
              className="profile-book-btn"
              onClick={() =>
                handleBookAppointment(selectedDoctor)
              }
            >
              Book Appointment
            </button>

          </div>

        </div>
      )}

    </main>
  );
}

export default Doctors;