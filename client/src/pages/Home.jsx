function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-label">
            SMART DIGITAL QUEUE MANAGEMENT
          </p>

          <h1>
            Skip the Queue.
            <br />
            Save Your Time.
          </h1>

          <p className="hero-description">
            Book your appointment, get a digital token,
            and track your queue without unnecessary waiting.
          </p>

          <div className="hero-buttons">
            <a href="/appointment" className="primary-btn">
              Book an Appointment
            </a>

            <a href="/doctors" className="secondary-btn">
              View Doctors
            </a>
          </div>

          <div className="hero-highlights">
            <span>✓ Easy Booking</span>
            <span>✓ Digital Token</span>
            <span>✓ Queue Tracking</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-icon">🎫</div>

            <h2>Your Queue, Digitized.</h2>

            <p>
              Know your token and track your turn
              from anywhere.
            </p>

            <div className="mini-queue">
              <div>
                <span>Your Token</span>
                <strong>#24</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>Waiting</strong>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* BENEFITS */}
      <section className="benefits-section">
        <div className="benefit-card">
          <div className="benefit-icon">🎫</div>
          <h2>Digital Token</h2>
          <p>
            Receive your queue number automatically
            after booking an appointment.
          </p>
        </div>

        <div className="benefit-card">
          <div className="benefit-icon">⏱️</div>
          <h2>Less Waiting</h2>
          <p>
            Know your queue position and avoid
            unnecessary waiting.
          </p>
        </div>

        <div className="benefit-card">
          <div className="benefit-icon">📱</div>
          <h2>Track Anywhere</h2>
          <p>
            Monitor your queue digitally instead
            of constantly waiting at the clinic.
          </p>
        </div>
      </section>


      {/* HOW IT WORKS */}
      <section className="how-section">
        <p className="section-label">
          SIMPLE & SMART
        </p>

        <h1>How QueueLess Works</h1>

        <p className="section-description">
          Four simple steps to make your healthcare
          visit easier.
        </p>

        <div className="steps-container">

          <div className="step-card">
            <div className="step-number">01</div>

            <h2>Book</h2>

            <p>
              Choose your preferred appointment
              date and time.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>

            <h2>Get Your Token</h2>

            <p>
              Receive a digital queue token
              automatically.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>

            <h2>Track</h2>

            <p>
              Monitor your queue position and
              estimated waiting time.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">04</div>

            <h2>Visit</h2>

            <p>
              Arrive when your turn is approaching
              and save valuable time.
            </p>
          </div>

        </div>
      </section>


      {/* WHY QUEUELESS */}
      <section className="why-section">

        <div className="why-content">
          <p className="section-label">
            WHY QUEUELESS?
          </p>

          <h1>
            A smarter way to manage
            the waiting experience.
          </h1>

          <p>
            QueueLess connects patients and healthcare
            staff through a simple digital queue system.
            Patients can manage their appointments while
            staff can efficiently manage the daily queue.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <span>📅</span>
            <h2>Easy Appointments</h2>
            <p>
              Book an appointment in just a few clicks.
            </p>
          </div>

          <div className="feature-card">
            <span>🎯</span>
            <h2>Automatic Tokens</h2>
            <p>
              Get a queue token automatically when
              your appointment is booked.
            </p>
          </div>

          <div className="feature-card">
            <span>📊</span>
            <h2>Queue Tracking</h2>
            <p>
              See your current position and estimated
              waiting time.
            </p>
          </div>

          <div className="feature-card">
            <span>👨‍⚕️</span>
            <h2>Staff Dashboard</h2>
            <p>
              Doctors and staff can manage patients
              and the daily queue.
            </p>
          </div>

          <div className="feature-card">
            <span>🔄</span>
            <h2>Live Updates</h2>
            <p>
              Queue information updates automatically
              as patients are served.
            </p>
          </div>

          <div className="feature-card">
            <span>🔐</span>
            <h2>Role-Based Access</h2>
            <p>
              Patients and healthcare staff get
              appropriate access to the system.
            </p>
          </div>

        </div>

      </section>


      {/* PATIENT SECTION */}
      <section className="patient-section">

        <div className="patient-card">
          <p className="section-label">
            FOR PATIENTS
          </p>

          <h1>Your Time Matters.</h1>

          <p>
            Don't spend unnecessary hours sitting in
            a waiting room. QueueLess helps you book
            your appointment and stay informed about
            your queue.
          </p>

          <a href="/register" className="primary-btn">
            Get Started
          </a>
        </div>

      </section>


      {/* STAFF SECTION */}
      <section className="staff-section">

        <div className="staff-content">
          <p className="section-label">
            FOR HEALTHCARE STAFF
          </p>

          <h1>
            Manage the Queue.
            <br />
            Focus on Patients.
          </h1>

          <p>
            Doctors and staff can manage today's queue,
            call the next patient, monitor appointment
            status, and view upcoming appointments
            from one dashboard.
          </p>

          <a href="/login" className="secondary-btn">
            Staff Login
          </a>
        </div>

        <div className="staff-features">
          <p>✓ View today's appointments</p>
          <p>✓ Call the next patient</p>
          <p>✓ Track waiting and completed patients</p>
          <p>✓ View upcoming appointments</p>
        </div>

      </section>


      {/* FINAL CTA */}
      <section className="cta-section">

        <p className="section-label">
          GET STARTED WITH QUEUELESS
        </p>

        <h1>
          Ready to Skip the Queue?
        </h1>

        <p>
          Book smarter. Wait less.
          Know your turn.
        </p>

        <a href="/register" className="primary-btn">
          Create Your Account
        </a>

      </section>

    </main>
  );
}

export default Home;