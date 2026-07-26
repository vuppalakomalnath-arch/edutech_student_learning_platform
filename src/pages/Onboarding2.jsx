import "./Onboarding2.css";
import { useNavigate } from "react-router-dom";
import StreakCard from "../assets/onboarding/streak-card.png";

function Onboarding2() {
  const navigate = useNavigate();
  return (
    <main className="onboarding2">

      <section className="heading-section">
        <h1>
          Build
          <br />
          <span>Consistency</span> Daily
        </h1>

        <p>
          Track streaks, achieve goals,
          <br />
          and monitor your progress
          <br />
          to stay motivated.
        </p>
      </section>

      <section className="image-section">
        <img src={StreakCard} alt="Streak Card" />
      </section>

      <section className="dots">
        <span></span>
        <span className="active"></span>
        <span></span>
      </section>

      <section className="buttons">
        <button className="back-btn" onClick={() => navigate("/onboarding")}>
          Back
        </button>

        <button className="next-btn" onClick={() => navigate("/onboarding-3")}>
          Next →
        </button>
      </section>

    </main>
  );
}

export default Onboarding2;