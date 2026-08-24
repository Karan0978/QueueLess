import { useEffect, useState } from "react";

function Queue() {
  const [user] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [appointments, setAppointments] = useState(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      return [];
    }

    const user = JSON.parse(savedUser);

    const savedAppointments = localStorage.getItem(
      `appointments_${user.email}`
    );

    return savedAppointments
      ? JSON.parse(savedAppointments)
      : [];
  });

  const [servingAppointment, setServingAppointment] = useState(null);
  const [queueData, setQueueData] = useState({});

  useEffect(() => {
    if (appointments.length === 0) return;

    async function fetchQueueData() {
      try {
        const servingResponse = await fetch(
          "https://queueless-7mz3.onrender.com/api/appointments/serving"
        );

        const servingData = await servingResponse.json();

        setServingAppointment(servingData);

        const updatedQueueData = {};

        for (const appointment of appointments) {
          try {
            const positionResponse = await fetch(
              `https://queueless-7mz3.onrender.com/api/appointments/position/${appointment._id}`
            );

            const positionData = await positionResponse.json();

            if (positionResponse.ok) {
              updatedQueueData[appointment._id] = {
                peopleBefore: positionData.peopleBefore,
                status: positionData.status,
              };
            }
          } catch (error) {
            console.error(
              `Error fetching position for ${appointment._id}:`,
              error
            );
          }
        }

        setQueueData(updatedQueueData);
      } catch (error) {
        console.error("Error fetching queue data:", error);
      }
    }

    fetchQueueData();

    const interval = setInterval(fetchQueueData, 5000);

    return () => clearInterval(interval);
  }, [appointments]);

  if (!user) {
    return (
      <main className="queue-page">
        <div className="queue-card">
          <h1>Please Login</h1>
          <p>Please login to view your appointments.</p>
        </div>
      </main>
    );
  }

  if (appointments.length === 0) {
    return (
      <main className="queue-page">
        <div className="queue-card">
          <h1>No Active Appointments</h1>

          <p>
            Please book an appointment first to get a queue token.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="queue-page">
      <div className="queue-card">

        <p className="queue-label">YOUR QUEUE</p>

        <h1>
          Hello, {user.name} 👋
        </h1>

        {appointments.map((appointment) => {
          const data = queueData[appointment._id];

          const peopleBefore = data
            ? data.peopleBefore
            : 0;

          const appointmentStatus = data
            ? data.status
            : appointment.status || "waiting";

          const tokenNumber = appointment.tokenNumber;

          const nowServing = servingAppointment
            ? servingAppointment.tokenNumber
            : 0;

          const estimatedWait = peopleBefore * 5;

          return (
            <div
              className="queue-appointment"
              key={appointment._id}
            >

              <h2>
                Token #{tokenNumber}
              </h2>

              <p>
                Appointment Date: {appointment.date}
              </p>

              <p>
                Appointment Time: {appointment.time}
              </p>

              <div className="queue-status">

                <div>
                  <span>Now Serving</span>

                  <strong>
                    {nowServing > 0
                      ? `#${nowServing}`
                      : "Not Started"}
                  </strong>
                </div>

                <div>
                  <span>People Before You</span>

                  <strong>
                    {peopleBefore}
                  </strong>
                </div>

                <div>
                  <span>Estimated Wait</span>

                  <strong>
                    {estimatedWait} min
                  </strong>
                </div>

              </div>

              <div className="queue-message">

                <h2>
                  {appointmentStatus === "completed"
                    ? "Appointment Completed ✅"
                    : appointmentStatus === "serving"
                    ? "It's your turn! 🎉"
                    : "You are in the queue! ⏳"}
                </h2>

                {appointmentStatus === "completed" ? (
                  <p>
                    Your appointment has been completed.
                    Thank you for using QueueLess.
                  </p>
                ) : appointmentStatus === "serving" ? (
                  <p>
                    Please proceed to the doctor.
                    It is your turn now.
                  </p>
                ) : (
                  <p>
                    Please keep your phone nearby.
                    We will notify you when your turn is approaching.
                  </p>
                )}

              </div>

              <hr />

            </div>
          );
        })}

      </div>
    </main>
  );
}

export default Queue;