const User = require("./models/User");
const Appointment = require("./models/Appointment");

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// =========================================
// MongoDB Connection
// =========================================

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.error(
      "MongoDB connection failed:",
      error.message
    );
  });

// =========================================
// Test Route
// =========================================

app.get("/", (req, res) => {
  res.json({
    message: "QueueLess API is running",
  });
});

// =========================================
// REGISTER
// =========================================

app.post("/api/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const existingUser = await User.findOne({
      email,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "patient",
    });

    res.status(201).json({
      message: "Registration successful",

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(
      "Registration error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
});

// =========================================
// LOGIN
// =========================================

app.post("/api/login", async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password",
      });
    }

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    res.json({
      message: "Login successful",

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(
      "Login error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
});

// =========================================
// CREATE APPOINTMENT
// =========================================

app.post("/api/appointments", async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      doctor,
      specialty,
      date,
      time,
    } = req.body;

    if (
      !patientName ||
      !patientEmail ||
      !doctor ||
      !specialty ||
      !date ||
      !time
    ) {
      return res.status(400).json({
        message:
          "Please fill all appointment details",
      });
    }

    // Prevent duplicate appointment
    const existingAppointment =
      await Appointment.findOne({
        patientEmail,
        date,
        time,
      });

    if (existingAppointment) {
      return res.status(400).json({
        message:
          "You already have an appointment at this date and time",
      });
    }

    // =========================================
    // Prevent Past Date
    // =========================================

    const appointmentDate = new Date(date);

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    if (appointmentDate < today) {
      return res.status(400).json({
        message:
          "Appointment date cannot be in the past",
      });
    }

    // =========================================
    // Prevent Past Time For Today
    // =========================================

    const currentDate = new Date()
      .toISOString()
      .split("T")[0];

    if (date === currentDate) {
      const currentTime = new Date()
        .toTimeString()
        .slice(0, 5);

      if (time < currentTime) {
        return res.status(400).json({
          message:
            "Appointment time cannot be in the past",
        });
      }
    }

    // =========================================
    // Generate Token Number
    // =========================================

    const lastAppointment =
      await Appointment.findOne({
        date,
      }).sort({
        tokenNumber: -1,
      });

    const tokenNumber = lastAppointment
      ? lastAppointment.tokenNumber + 1
      : 1;

    // =========================================
    // Create Appointment
    // =========================================

    const appointment =
      await Appointment.create({
        patientName,
        patientEmail,
        doctor,
        specialty,
        date,
        time,
        tokenNumber,
        status: "waiting",
      });

    res.status(201).json({
      message:
        "Appointment booked successfully",

      appointment,
    });
  } catch (error) {
    console.error(
      "Appointment error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
});

// =========================================
// GET TODAY'S APPOINTMENTS
// =========================================

app.get("/api/appointments", async (req, res) => {
  try {
    const today = new Date()
      .toISOString()
      .split("T")[0];

    const appointments =
      await Appointment.find({
        date: today,
      }).sort({
        tokenNumber: 1,
      });

    res.json(appointments);
  } catch (error) {
    console.error(
      "Queue error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
});

// =========================================
// GET UPCOMING APPOINTMENTS
// =========================================

app.get(
  "/api/appointments/upcoming",
  async (req, res) => {
    try {
      const today = new Date()
        .toISOString()
        .split("T")[0];

      const appointments =
        await Appointment.find({
          date: {
            $gt: today,
          },
        }).sort({
          date: 1,
          tokenNumber: 1,
        });

      res.json(appointments);
    } catch (error) {
      console.error(
        "Upcoming appointments error:",
        error
      );

      res.status(500).json({
        message: "Server error",
      });
    }
  }
);

// =========================================
// CALL NEXT PATIENT
// =========================================

app.put(
  "/api/appointments/next",
  async (req, res) => {
    try {
      const today = new Date()
        .toISOString()
        .split("T")[0];

      // Find current serving patient
      const currentServing =
        await Appointment.findOne({
          status: "serving",
          date: today,
        });

      // Complete current patient
      if (currentServing) {
        currentServing.status =
          "completed";

        // Fix old appointments
        // that were created before
        // doctor and specialty were added
        if (!currentServing.doctor) {
          currentServing.doctor =
            "Not specified";
        }

        if (!currentServing.specialty) {
          currentServing.specialty =
            "Not specified";
        }

        await currentServing.save();
      }

      // Find next waiting patient
      const nextAppointment =
        await Appointment.findOne({
          status: "waiting",
          date: today,
        }).sort({
          tokenNumber: 1,
        });

      if (!nextAppointment) {
        return res.status(404).json({
          message:
            "No waiting patients for today",
        });
      }

      // Fix old appointment data
      if (!nextAppointment.doctor) {
        nextAppointment.doctor =
          "Not specified";
      }

      if (!nextAppointment.specialty) {
        nextAppointment.specialty =
          "Not specified";
      }

      // Change status
      nextAppointment.status =
        "serving";

      await nextAppointment.save();

      res.json({
        message:
          "Next patient called",

        appointment:
          nextAppointment,
      });
    } catch (error) {
      console.error(
        "Call next error:",
        error
      );

      res.status(500).json({
        message: "Server error",
      });
    }
  }
);

// =========================================
// GET CURRENTLY SERVING PATIENT
// =========================================

app.get(
  "/api/appointments/serving",
  async (req, res) => {
    try {
      const today = new Date()
        .toISOString()
        .split("T")[0];

      const servingAppointment =
        await Appointment.findOne({
          status: "serving",
          date: today,
        });

      res.json(servingAppointment);
    } catch (error) {
      console.error(
        "Serving appointment error:",
        error
      );

      res.status(500).json({
        message: "Server error",
      });
    }
  }
);

// =========================================
// GET QUEUE POSITION
// =========================================

app.get(
  "/api/appointments/position/:id",
  async (req, res) => {
    try {
      const today = new Date()
        .toISOString()
        .split("T")[0];

      const appointment =
        await Appointment.findOne({
          _id: req.params.id,
          date: today,
        });

      if (!appointment) {
        return res.status(404).json({
          message:
            "Appointment not found",
        });
      }

      const peopleBefore =
        await Appointment.countDocuments({
          date: today,
          status: "waiting",
          tokenNumber: {
            $lt: appointment.tokenNumber,
          },
        });

      res.json({
        tokenNumber:
          appointment.tokenNumber,

        peopleBefore,

        status:
          appointment.status,
      });
    } catch (error) {
      console.error(
        "Queue position error:",
        error
      );

      res.status(500).json({
        message: "Server error",
      });
    }
  }
);

// =========================================
// START SERVER
// =========================================

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `QueueLess server running on http://localhost:${PORT}`
  );
});