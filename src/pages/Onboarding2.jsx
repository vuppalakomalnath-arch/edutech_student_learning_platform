import "./Onboarding2.css";

import StreakCard from "../assets/onboarding/streak-card.png";

function Onboarding2() {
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
        <button className="back-btn">
          Back
        </button>

        <button className="next-btn">
          Next →
        </button>
      </section>

    </main>
  );
}

export default Onboarding2;