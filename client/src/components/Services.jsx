function Services() {
  return (
    <section className="services" id="services">

      <div className="section-title">
        <span>What I Do</span>
        <h2>My Services</h2>
      </div>

      <div className="services-container">

        <div className="service-card">
          <div className="service-icon">⚛</div>
          <h3>Frontend Development</h3>

          <p>
            Responsive, modern websites built with React, HTML,
            CSS and JavaScript.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">🟢</div>
          <h3>Backend Development</h3>

          <p>
            Secure backend APIs using Node.js, Express and MongoDB.
          </p>
        </div>

        <div className="service-card">
          <div className="service-icon">💻</div>
          <h3>WordPress</h3>

          <p>
            Professional WordPress business websites, blogs and landing pages.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Services;