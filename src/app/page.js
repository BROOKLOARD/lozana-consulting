"use client";

import { useState } from "react";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main style={{ fontFamily: "Arial, sans-serif", margin: 0 }}>
      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 40px",
          background: "#ffffff",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          position: "sticky",
          top: 0,
        }}
      >
        <h2>LOZANA Consulting</h2>
        <div>
          <a href="#services" style={linkStyle}>Services</a>
          <a href="#about" style={linkStyle}>About</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "42px", marginBottom: "20px" }}>
          Turning Strategy Into Successful Project Delivery
        </h1>
        <p style={{ maxWidth: 700, margin: "auto", color: "#555" }}>
          LOZANA Consulting provides professional project management,
          PMO advisory, and business consulting services helping
          organizations deliver complex projects successfully.
        </p>
      </section>

      {/* SERVICES */}
      <section id="services" style={sectionStyle}>
        <h2 style={centerTitle}>Our Services</h2>

        <div style={gridStyle}>
          <ServiceCard
            title="Project Management Consulting"
            text="Planning, execution support, governance setup, and project recovery services."
          />
          <ServiceCard
            title="PMO Setup & Optimization"
            text="Designing PMO frameworks, reporting systems, KPIs, and portfolio governance."
          />
          <ServiceCard
            title="Business & Digital Advisory"
            text="Operational improvement and technology project advisory."
          />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={sectionWhite}>
        <h2 style={centerTitle}>About LOZANA Consulting</h2>
        <p style={{ maxWidth: 800, margin: "auto", textAlign: "center" }}>
          LOZANA Consulting is a professional consulting firm focused on
          improving project delivery success. We combine global project
          management standards with practical implementation experience
          to deliver measurable results.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" style={contactStyle}>
        <h2>Contact Us</h2>
        <p>Let's discuss how we can support your next project.</p>

        {submitted ? (
          <p style={{ color: "lightgreen" }}>
            Thank you! Your message has been received.
          </p>
        ) : (
          <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "auto" }}>
            <input required placeholder="Your Name" style={inputStyle} />
            <input required type="email" placeholder="Email Address" style={inputStyle} />
            <textarea required placeholder="Message" style={inputStyle} />
            <button style={buttonStyle}>Send Message</button>
          </form>
        )}

        <p style={{ marginTop: 30 }}>info@lozanaconsulting.com</p>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#000",
          color: "#aaa",
          textAlign: "center",
          padding: "15px",
        }}
      >
        © {new Date().getFullYear()} LOZANA Consulting. All rights reserved.
      </footer>
    </main>
  );
}

/* COMPONENTS */

function ServiceCard({ title, text }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: 20,
        borderRadius: 10,
        boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
      }}
    >
      <h3>{title}</h3>
      <p style={{ color: "#555" }}>{text}</p>
    </div>
  );
}

/* STYLES */

const linkStyle = {
  marginLeft: 20,
  textDecoration: "none",
  color: "#333",
};

const sectionStyle = {
  padding: "60px 20px",
  background: "#f5f5f5",
};

const sectionWhite = {
  padding: "60px 20px",
  background: "#ffffff",
};

const centerTitle = {
  textAlign: "center",
  marginBottom: 40,
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: 20,
  maxWidth: 1000,
  margin: "auto",
};

const contactStyle = {
  background: "#111",
  color: "white",
  padding: "60px 20px",
  textAlign: "center",
};

const inputStyle = {
  width: "100%",
  padding: 10,
  marginBottom: 10,
  borderRadius: 6,
  border: "none",
};

const buttonStyle = {
  width: "100%",
  padding: 12,
  background: "#fff",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};