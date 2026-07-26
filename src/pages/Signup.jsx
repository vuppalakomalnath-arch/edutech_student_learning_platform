import "./Signup.css";
import { useNavigate } from "react-router-dom";
import PersonIcon from "../assets/login/person.svg";
import EmailIcon from "../assets/login/email.svg";
import LockIcon from "../assets/login/lock.svg";

function Signup() {
  const navigate = useNavigate();
  return (
    <main className="signup-page">
      <section className="signup-container">

        {/* Back Button */}
        <button className="back-btn" onClick={()=> navigate("/login")}>
          ←
        </button>

        {/* Heading */}
        <h1 className="signup-title">Create Account</h1>

        <p className="signup-subtitle">
          Start your learning journey today!
        </p>

        {/* Signup Form */}
        <form className="signup-form">

          {/* Full Name */}
          <div className="input-group">
            <img src={PersonIcon} alt="Full Name" className="input-icon" />
            <input
              type="text"
              placeholder="Full Name"
            />
          </div>

          {/* Email */}
          <div className="input-group">
            <img src={EmailIcon} alt="Email" className="input-icon" />
            <input
              type="email"
              placeholder="Email address"
            />
          </div>

          {/* Password */}
          <div className="input-group">
            <img src={LockIcon} alt="Password" className="input-icon" />
            <input
              type="password"
              placeholder="Password"
            />
          </div>

          {/* Confirm Password */}
          <div className="input-group">
            <img src={LockIcon} alt="Confirm Password" className="input-icon" />
            <input
              type="password"
              placeholder="Confirm Password"
            />
          </div>

          {/* Role */}
          <h3 className="role-title">Select your role</h3>

          <select className="role-select">
            <option>Choose your role</option>
            <option>Student</option>
            <option>Working Professional</option>
            <option>Job Seeker</option>
          </select>

          {/* Radio Buttons */}
          {/* <div className="radio-group">

            <label>
              <input
                type="radio"
                name="role"
                defaultChecked
              />
              Student
            </label>

            <label>
              <input
                type="radio"
                name="role"
              />
              Working Professional
            </label>

            <label>
              <input
                type="radio"
                name="role"
              />
              Job Seeker
            </label>

          </div> */}

          <button
            type="submit"
            className="signup-btn"
          >
            Create Account
          </button>

        </form>

        <p className="login-text">
          Already have an account?
          <span className="login-link" onClick={()=> navigate("/login")}> Login</span>
        </p>

      </section>
    </main>
  );
}

export default Signup;