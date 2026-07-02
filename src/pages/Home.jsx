import { Link } from "react-router-dom";
import "./Home.css";

const problems = [
  { emoji: "🚔", title: "Police Harassment", desc: "Stopped on the road with complete documents and still asked to pay? Know exactly what to say." },
  { emoji: "🏠", title: "Landlord Disputes", desc: "Illegal eviction, withheld rent, changed locks — find out where the law stands." },
  { emoji: "💼", title: "Workplace Rights", desc: "Unpaid salaries, wrongful dismissal, unsafe conditions — you have rights as a worker." },
  { emoji: "🏛️", title: "Corrupt Officials", desc: "Know the right channels to report corruption and hold officials accountable." },
];

const steps = [
  { step: "01", title: "Describe your situation", desc: "Type what happened to you in plain, everyday language. No legal training needed." },
  { step: "02", title: "Get a clear answer", desc: "LexNaija reads your situation, matches it to Nigerian law, and tells you exactly where you stand." },
  { step: "03", title: "Know your next step", desc: "Whether it's a phone call, a report, or just knowing your rights — you'll leave with a plan." },
];

export default function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-badge">🇳🇬 Built for Nigerians</div>
        <h1>Your rights, in plain language.</h1>
        <p>
          Most Nigerians have been in a situation where they felt powerless against authority.
          LexNaija puts the law on your side — instantly, clearly, and for free.
        </p>
        <div className="hero-actions">
          <Link to="/chat" className="btn-primary">Ask LexNaija →</Link>
          <Link to="/about" className="btn-secondary">Learn more</Link>
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="problems">
        <div className="section-label">What we help with</div>
        <h2>The situations every Nigerian knows</h2>
        <div className="problems-grid">
          {problems.map((p, i) => (
            <div className="problem-card" key={i}>
              <div className="problem-emoji">{p.emoji}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how">
        <div className="section-label">How it works</div>
        <h2>Three steps to knowing your rights</h2>
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step" key={i}>
              <div className="step-number">{s.step}</div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2>The law protects you. Now you can too.</h2>
        <p>LexNaija is free, instant, and built for the everyday Nigerian.</p>
        <Link to="/chat" className="btn-primary">Get started →</Link>
      </section>
    </div>
  );
}
