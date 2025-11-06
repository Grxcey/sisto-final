import React from "react";
import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/logIn");
  };

  const handleLearnMore = () => {
    document.getElementById("features").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes backgroundMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @media (max-width: 768px) {
          .pet-image {
            display: none;
          }
        }
      `}</style>

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.title}>
            Welcome to <span style={styles.brand}>Online Booking and Reminder!</span>
          </h1>
          <p style={styles.subtitle}>
            Simplify your pet care — book <b>grooming</b>, <b>vet visits</b>, and <b>reminders</b> in one spot.
          </p>
          <div style={styles.buttons}>
            <button style={{ ...styles.btn, ...styles.primary }} onClick={handleGetStarted}>
              Get Started
            </button>
            <button style={{ ...styles.btn, ...styles.secondary }} onClick={handleLearnMore}>
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION (LEARN MORE) */}
      <section id="features" style={styles.features}>
        <h2 style={styles.sectionTitle}>Why Pet Owners Love Pawfect?</h2>

        {/* Pet Images */}
        <div style={styles.petsRow}>
          
          <div style={styles.cardContainer}>
            <div style={{ ...styles.card, ...styles.card1 }}>
              <div style={styles.icon}>🐱🐶</div>
              <h3 style={styles.cardTitle}>Easy Scheduling</h3>
              <p style={styles.cardText}>Book grooming or vet visits quickly and easily.</p>
            </div>
            <div style={{ ...styles.card, ...styles.card2 }}>
              <div style={styles.icon}>🐾</div>
              <h3 style={styles.cardTitle}>Smart Reminders</h3>
              <p style={styles.cardText}>Never miss an appointment or vaccination again.</p>
            </div>
            <div style={{ ...styles.card, ...styles.card3 }}>
              <div style={styles.icon}>🐕🐈</div>
              <h3 style={styles.cardTitle}>Service Management</h3>
              <p style={styles.cardText}>Organize your pet care services all in one place.</p>
            </div>
          </div>
          
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section style={styles.about}>
        <div style={styles.aboutContent}>
          <h2 style={styles.aboutTitle}>Because Every Pet Deserves the Best Care 🐾</h2>
          <p style={styles.aboutText}>
            Pawfect helps pet parents save time while ensuring their furry friends get the love, care, and attention they deserve.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <h3 style={styles.footerTitle}>Join Our Paw Family!</h3>
        <button style={{ ...styles.btn, ...styles.primary }} onClick={handleGetStarted}>
          Get Started
        </button>
        <p style={styles.footerText}>© 2025 Pawfect Booking. All rights reserved.</p>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    color: "#333",
    minHeight: "100vh",
    backgroundColor: "#fff6eb",
  },
  hero: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    color: "#4a3f35",
  },
  heroContent: {
    background: "rgba(255, 255, 255, 0.85)",
    backdropFilter: "blur(8px)",
    borderRadius: "20px",
    padding: "3rem 2rem",
    maxWidth: "700px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
  },
  title: { fontSize: "3rem", fontWeight: "800", marginBottom: "1rem" },
  brand: {
    color: "#ff914d",
  },
  subtitle: { fontSize: "1.2rem", marginBottom: "2rem", lineHeight: 1.5 },
  buttons: { display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" },
  btn: {
    border: "none",
    borderRadius: "50px",
    padding: "12px 32px",
    fontSize: "1rem",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  primary: {
    backgroundColor: "#ff914d",
    color: "#fff",
    boxShadow: "0 4px 15px rgba(255,145,77,0.4)",
  },
  secondary: {
    background: "rgba(255,255,255,0.3)",
    color: "#4a3f35",
    border: "1px solid rgba(255,255,255,0.6)",
  },
  features: { padding: "6rem 2rem", textAlign: "center", backgroundColor: "#fffef9" },
  sectionTitle: { fontSize: "2.2rem", fontWeight: "700", marginBottom: "3rem", color: "#4a3f35" },
  petsRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "2rem",
  },
  petImageLeft: {
    width: "180px",
    height: "auto",
  },
  petImageRight: {
    width: "180px",
    height: "auto",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "2rem",
  },
  card: {
    width: "300px",
    borderRadius: "20px",
    padding: "2rem",
    color: "#fff",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  card1: { background: "linear-gradient(135deg, #ffb26b, #ff914d)" },
  card2: { background: "linear-gradient(135deg, #a3d9a5, #6dcf9d)" },
  card3: { background: "linear-gradient(135deg, #84a9ac, #3b6978)" },
  icon: { fontSize: "2.5rem", marginBottom: "1rem" },
  cardTitle: { fontSize: "1.4rem", fontWeight: "700", marginBottom: "1rem" },
  cardText: { fontSize: "1rem", lineHeight: 1.5 },
  about: { padding: "6rem 2rem", textAlign: "center", backgroundColor: "#fff8f1" },
  aboutContent: { maxWidth: "700px", margin: "0 auto" },
  aboutTitle: { fontSize: "2rem", fontWeight: "700", color: "#4a3f35", marginBottom: "1rem" },
  aboutText: { fontSize: "1.1rem", color: "#5f554f", lineHeight: 1.6 },
  footer: {
    background: "linear-gradient(135deg, #ff914d, #6dcf9d)",
    color: "#fff",
    textAlign: "center",
    padding: "4rem 2rem",
  },
  footerTitle: { fontSize: "2rem", fontWeight: "800", marginBottom: "1rem" },
  footerText: { marginTop: "1.5rem", fontSize: "0.9rem", opacity: 0.8 },
};

export default Home;
