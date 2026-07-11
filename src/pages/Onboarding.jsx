import "./Onboarding.css";

import StudentIllustration from "../assets/onborading/student_icon.svg";
import PlayIcon from "../assets/onborading/play_icon.svg";
import PaintIcon from "../assets/onborading/paint_icon.svg";
import BookIcon from "../assets/onborading/book_icon.svg";

function Onboarding() {
  return (
    <main className="onboarding">
      <section className="hero">
        <h1>
          Learn.
          <br />
          Practice.
          <span> Grow.</span>
        </h1>

        <p>
          Courses, coding practice,
          <br />
          quizzes, and AI support
          <br />
          in one platform
        </p>
      </section>

      <section className="feature-icons">
        <div className="icon-box">
          <img src={PlayIcon} alt="Video Learning" />
        </div>

        <div className="icon-box">
          <img src={PaintIcon} alt="Practice" />
        </div>

        <div className="icon-box">
          <img src={BookIcon} alt="Courses" />
        </div>
      </section>

      <section className="illustration">
        <img src={StudentIllustration} alt="Student Illustration" />
      </section>

      <section className="pagination">
        <span className="active"></span>
        <span></span>
        <span></span>
      </section>

      <section className="bottom-buttons">
        <button className="skip-btn">Skip</button>

        <button className="next-btn">
          Next →
        </button>
      </section>
    </main>
  );
}

export default Onboarding;