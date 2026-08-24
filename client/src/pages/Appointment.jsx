import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Appointment() {
  const navigate = useNavigate();

  const [selectedDoctor] = useState(() => {
    const savedDoctor = localStorage.getItem("selectedDoctor");

    return savedDoctor ? JSON.parse(savedDoctor) : null;
  });

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      setMessage("Please login first.");
      return;
    }

    if (!selectedDoctor) {
      setMessage("Please select a doctor first.");
      return;
    }

    const user = JSON.parse(savedUser);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://queueless-7mz3.onrender.com/api/appointments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            patientName: name,
            patientEmail: user.email,

            doctor: selectedDoctor.name,
            specialty: selectedDoctor.specialty,

            date,
            time,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.message || "Appointment booking failed"
        );
        return;
      }

      console.log("Appointment:", data.appointment);

      const appointmentKey = `appointments_${user.email}`;

const savedAppointments = localStorage.getItem(appointmentKey);

const appointments = savedAppointments
  ? JSON.parse(savedAppointments)
  : [];

appointments.push(data.appointment);

localStorage.setItem(
  appointmentKey,
  JSON.stringify(appointments)
);

      localStorage.removeItem("selectedDoctor");

      navigate("/queue");
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="appointment-page">
      <div className="appointment-card">

        <h1>Book An Appointment</h1>

        <p>
          Choose your doctor, preferred date and time.
        </p>

        {/* SELECTED DOCTOR */}

        {selectedDoctor ? (
          <div className="selected-doctor">
            <span>Selected Doctor</span>

            <h2>{selectedDoctor.name}</h2>

            <p>{selectedDoctor.specialty}</p>
          </div>
        ) : (
          <div className="selected-doctor warning">
            <p>
              No doctor selected.
            </p>

            <button
              type="button"
              className="secondary-btn"
              onClick={() => navigate("/doctors")}
            >
              Choose Doctor
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Patient Name</label>

            <input
              type="text"
              placeholder="Enter patient name"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Appointment Date</label>

            <input
              type="date"
              value={date}
              min={
                new Date()
                  .toISOString()
                  .split("T")[0]
              }
              onChange={(event) =>
                setDate(event.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Appointment Time</label>

            <input
              type="time"
              value={time}
              onChange={(event) =>
                setTime(event.target.value)
              }
              required
            />
          </div>

          <button
            type="submit"
            className="primary-btn appointment-btn"
            disabled={loading || !selectedDoctor}
          >
            {loading
              ? "Booking..."
              : "Book Appointment"}
          </button>

          {message && <p>{message}</p>}

        </form>
      </div>
    </main>
  );
}

export default Appointment;