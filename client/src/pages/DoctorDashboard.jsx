import { useEffect, useState } from "react";

function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [upcomingLoading, setUpcomingLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function fetchAppointments() {
    try {
      const response = await fetch(
        "https://queueless-7mz3.onrender.com/api/appointments"
      );

      if (!response.ok) {
        throw new Error("Failed to load today's appointments");
      }

      const data = await response.json();

      setAppointments(data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setMessage("Unable to load queue");
    } finally {
      setLoading(false);
    }
  }

  async function fetchUpcomingAppointments() {
    try {
      const response = await fetch(
        "https://queueless-7mz3.onrender.com/api/appointments/upcoming"
      );

      if (!response.ok) {
        throw new Error("Failed to load upcoming appointments");
      }

      const data = await response.json();

      setUpcomingAppointments(data);
    } catch (error) {
      console.error(
        "Error fetching upcoming appointments:",
        error
      );
    } finally {
      setUpcomingLoading(false);
    }
  }

  async function callNextPatient() {
    try {
      setMessage("");

      const response = await fetch(
        "https://queueless-7mz3.onrender.com/api/appointments/next",
        {
          method: "PUT",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      setMessage(
        `Now serving Token #${data.appointment.tokenNumber} - ${data.appointment.patientName}`
      );

      fetchAppointments();
    } catch (error) {
      console.error("Call next error:", error);
      setMessage("Unable to connect to server");
    }
  }

  useEffect(() => {
    fetchAppointments();
    fetchUpcomingAppointments();

    const interval = setInterval(() => {
      fetchAppointments();
      fetchUpcomingAppointments();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const waitingCount = appointments.filter(
    (appointment) => appointment.status === "waiting"
  ).length;

  const servingCount = appointments.filter(
    (appointment) => appointment.status === "serving"
  ).length;

  const completedCount = appointments.filter(
    (appointment) => appointment.status === "completed"
  ).length;

  const servingPatient = appointments.find(
    (appointment) => appointment.status === "serving"
  );

  return (
    <main className="queue-page">
      <div className="queue-card">

        <p className="queue-label">
          DOCTOR / STAFF DASHBOARD
        </p>

        <h1>Today's Queue</h1>

        {/* QUEUE COUNTERS */}

        <div className="queue-status">

          <div>
            <span>Waiting</span>
            <strong>{waitingCount}</strong>
          </div>

          <div>
            <span>Serving</span>
            <strong>{servingCount}</strong>
          </div>

          <div>
            <span>Completed</span>
            <strong>{completedCount}</strong>
          </div>

        </div>

        {/* CURRENTLY SERVING */}

        {servingPatient && (
          <div className="queue-message">

            <h2>
              🩺 Now Serving Token #
              {servingPatient.tokenNumber}
            </h2>

            <p>
              Patient:{" "}
              <strong>
                {servingPatient.patientName}
              </strong>
            </p>

            <p>
              Doctor:{" "}
              <strong>
                {servingPatient.doctor}
              </strong>
            </p>

          </div>
        )}

        {/* CALL NEXT */}

        <button
          className="primary-btn"
          onClick={callNextPatient}
          disabled={waitingCount === 0}
        >
          {waitingCount === 0
            ? "No Waiting Patients"
            : "Call Next Patient"}
        </button>

        {message && <p>{message}</p>}

        <br />

        {/* TODAY'S APPOINTMENTS */}

        <h2>Today's Appointments</h2>

        {loading ? (
          <p>Loading queue...</p>
        ) : appointments.length === 0 ? (
          <p>No appointments for today.</p>
        ) : (
          <div>

            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                style={{
                  border: "1px solid #ddd",
                  padding: "15px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >

                <h2>
                  Token #{appointment.tokenNumber}
                </h2>

                <p>
                  Patient:{" "}
                  <strong>
                    {appointment.patientName}
                  </strong>
                </p>

                <p>
                  Doctor:{" "}
                  <strong>
                    {appointment.doctor || "Not specified"}
                  </strong>
                </p>

                <p>
                  Specialty:{" "}
                  <strong>
                    {appointment.specialty || "Not specified"}
                  </strong>
                </p>

                <p>
                  Date: {appointment.date}
                </p>

                <p>
                  Time: {appointment.time}
                </p>

                <p>
                  Status:{" "}
                  <strong>
                    {appointment.status}
                  </strong>
                </p>

              </div>
            ))}

          </div>
        )}

        {/* UPCOMING APPOINTMENTS */}

        <br />

        <h2>Upcoming Appointments</h2>

        {upcomingLoading ? (
          <p>Loading upcoming appointments...</p>
        ) : upcomingAppointments.length === 0 ? (
          <p>No upcoming appointments.</p>
        ) : (
          <div>

            {upcomingAppointments.map(
              (appointment) => (
                <div
                  key={appointment._id}
                  style={{
                    border: "1px solid #ddd",
                    padding: "15px",
                    marginBottom: "10px",
                    borderRadius: "8px",
                  }}
                >

                  <h2>
                    Token #{appointment.tokenNumber}
                  </h2>

                  <p>
                    Patient:{" "}
                    <strong>
                      {appointment.patientName}
                    </strong>
                  </p>

                  <p>
                    Doctor:{" "}
                    <strong>
                      {appointment.doctor ||
                        "Not specified"}
                    </strong>
                  </p>

                  <p>
                    Specialty:{" "}
                    <strong>
                      {appointment.specialty ||
                        "Not specified"}
                    </strong>
                  </p>

                  <p>
                    Date: {appointment.date}
                  </p>

                  <p>
                    Time: {appointment.time}
                  </p>

                  <p>
                    Status:{" "}
                    <strong>
                      {appointment.status}
                    </strong>
                  </p>

                </div>
              )
            )}

          </div>
        )}

      </div>
    </main>
  );
}

export default DoctorDashboard;