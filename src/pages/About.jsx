import { Link } from "react-router-dom";
import "./About.css";

import iyanda from "../assets/iyanda.jpg";
import chiweuba from "../assets/chiweuba.jpg";
import deji from "../assets/deji.png";
import samuel from "../assets/samuel.png";

const team = [
  { name: "Iyanda Olawale Daniel", role: "Developer & Team Lead", img: iyanda },
  { name: "Ugbo Chiweuba Ebenezer", role: "Research & Legal Analyst", img: chiweuba },
  { name: "Deji Stephen", role: "Product Strategist", img: deji },
  { name: "Owoeye Samuel", role: "UI/UX Designer", img: samuel },
];

export default function About() {
  return (
    <div className="about">
      <section className="about-hero">
        <div className="section-label">Our story</div>
        <h1>Built by Nigerians, for Nigerians.</h1>
        <p>
          LexNaija was born from a simple frustration — watching people get cheated,
          harassed, and taken advantage of, not because the law failed them, but because
          they simply did not know what the law said on their behalf.
        </p>
      </section>

      <section className="about-mission">
        <div className="mission-card">
          <div className="mission-icon">⚖️</div>
          <h2>Our Mission</h2>
          <p>
            To make Nigerian law accessible to every citizen — not just those who can
            afford a lawyer. We believe that knowing your rights should not be a privilege.
            It should be as easy as sending a message.
          </p>
        </div>
      </section>

      <section className="about-story">
        <h2>Why we built this</h2>
        <p>
          Every Nigerian has a story. A relative stopped by police on a road with complete
          documents, forced to pay before being allowed to move on. A neighbour whose
          belongings were searched and scattered because he refused to comply with unlawful
          demands. These are not rare events. They happen every day, to ordinary people
          who had no idea they could push back.
        </p>
        <p>
          LexNaija is our answer to that. Not a textbook, not a law firm — a tool that
          sits in your pocket and tells you, in plain language, exactly where you stand.
        </p>
      </section>

      <section className="about-team">
        <div className="section-label">WHO WE ARE</div>
        <h2>Meet The Team</h2>
        <div className="team-grid">
          {team.map((t, i) => (
            <div className="team-card" key={i}>
             <img src={t.img} alt={t.name} className="team-photo" />
              <h3>{t.name}</h3>
              <p>{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to know your rights?</h2>
        <Link to="/chat" className="btn-primary">Talk to LexNaija →</Link>
      </section>
    </div>
  );
}
