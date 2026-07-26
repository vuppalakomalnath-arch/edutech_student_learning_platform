import "./Login.css";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/login/logo.png";
import EmailIcon from "../assets/login/email.svg";
import LockIcon from "../assets/login/lock.svg";
import GoogleIcon from "../assets/login/google.svg";
import LinkedInIcon from "../assets/login/linkedin.svg";

function Login() {
  const navigate = useNavigate();
  return (
    <main className="login-page">
      <section className="login-container">
        {/* Logo */}
        <img src={Logo} alt="EduTech Logo" className="login-logo" />

        {/* Heading */}
        <h1 className="login-title">EduTech</h1>
        <p className="login-subtitle">Learn. Practice. Grow.</p>

        {/* Login Form */}
        <form className="login-form">
          <div className="input-group">
            <img src={EmailIcon} alt="Email" className="input-icon" />
            <input
              type="email"
              placeholder="Email address"
            />
          </div>

          <div className="input-group">
            <img src={LockIcon} alt="Password" className="input-icon" />
            <input
              type="password"
              placeholder="Password"
            />
          </div>

          <a href="#" className="forgot-password">
            Forgot Password?
          </a>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="divider">
          <span></span>
          <p>Or Continue with</p>
          <span></span>
        </div>

        {/* Social Buttons */}
        <button className="social-btn">
          <img src={GoogleIcon} alt="Google" />
          Continue with Google
        </button>

        <button className="social-btn">
          <img src={LinkedInIcon} alt="LinkedIn" />
          Continue with LinkedIn
        </button>

        {/* Footer */}
        <p className="signup-text">
          Don't have an account?{" "}
          <span className="signup-link" onClick={()=> navigate("/signup")}>Sign Up</span>
        </p>
      </section>
    </main>
  );
}

export default Login;