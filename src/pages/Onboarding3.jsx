import "./Onboarding3.css";
import { useNavigate } from "react-router-dom";
import Robot from "../assets/onboarding/robot.svg";

function Onboarding3() {
  const navigate = useNavigate();
  return (
    <main className="onboarding3">

      <section className="hero">

        <h1>
          Learn with
          <br />
          <span>AI</span> Mentor
        </h1>

        <p>
          Ask doubts, debug code, and
          <br />
          get explanations instantly
          <br />
          from your mentor.
        </p>

      </section>

      <section className="chat-preview">

        <div className="question-card">
          Why is my code
          <br />
          not working?
        </div>

        <img
          src={Robot}
          alt="AI Robot"
          className="robot"
        />

        <div className="code-card">
          <p>
            for 1 in range(5);
            <br />
            print(1)
          </p>
        </div>

        <div className="answer-card">
          Use range(1,6) to input
          <br />
          5 in the output.
        </div>

      </section>

      <section className="dots">
        <span></span>
        <span></span>
        <span className="active"></span>
      </section>

      <section className="buttons">

        <button className="back-btn" onClick={() => navigate("/onboarding-2")}>
          Back
        </button>

        <button className="start-btn" onClick={() => navigate("/login")}>
          Get Started
        </button>

      </section>

    </main>
  );
}

export default Onboarding3;