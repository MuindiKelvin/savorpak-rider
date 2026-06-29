import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, Lock, Eye, EyeOff, Smartphone, Headset, ChevronRight, Droplet } from "lucide-react";
import StatusBar from "../components/StatusBar";
import "./LoginScreen.css";

export default function LoginScreen() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("0712 345 678");
  const [password, setPassword] = useState("password");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/home");
  };

  return (
    <div className="app-screen login-screen">
      <div className="login-screen__hero">
        <StatusBar />
        <div className="login-screen__brand">
          <div className="login-screen__logo">
            <span className="login-screen__logo-savor">SAVOR</span>
            <span className="login-screen__logo-pak">
              PAK
              <Droplet size={14} className="login-screen__logo-drop" />
            </span>
          </div>
          <div className="login-screen__tagline">
            <span className="login-screen__tagline-line" />
            FAST, RELIABLE &amp; RIGHT TO YOUR DOOR
            <span className="login-screen__tagline-line" />
          </div>
          <div className="login-screen__app-label">RIDER APP</div>
        </div>
        <div className="login-screen__bottles" aria-hidden="true">
          <svg viewBox="0 0 160 140" width="140" height="120">
            <rect x="20" y="30" width="50" height="95" rx="10" fill="#ffffff" opacity="0.22" />
            <rect x="32" y="14" width="26" height="20" rx="4" fill="#ffffff" opacity="0.3" />
            <rect x="75" y="10" width="55" height="115" rx="10" fill="#ffffff" opacity="0.3" />
            <rect x="88" y="-6" width="28" height="22" rx="4" fill="#ffffff" opacity="0.38" />
          </svg>
        </div>
      </div>

      <div className="login-screen__sheet">
        <h1 className="login-screen__title">Welcome back!</h1>
        <p className="login-screen__subtitle">Log in to continue</p>

        <form onSubmit={handleLogin} className="login-screen__form">
          <label className="login-screen__label" htmlFor="phone">
            Phone Number
          </label>
          <div className="login-screen__input-wrap">
            <Phone size={18} className="login-screen__input-icon" />
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="login-screen__input"
              autoComplete="tel"
            />
          </div>

          <label className="login-screen__label" htmlFor="password">
            Password
          </label>
          <div className="login-screen__input-wrap">
            <Lock size={18} className="login-screen__input-icon" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-screen__input"
              autoComplete="current-password"
            />
            <button
              type="button"
              className="login-screen__eye-btn"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="login-screen__forgot-row">
            <button type="button" className="login-screen__forgot">
              Forgot Password?
            </button>
          </div>

          <button type="submit" className="login-screen__login-btn">
            Log In
          </button>
        </form>

        <div className="login-screen__divider">
          <span />
          <span className="login-screen__divider-text">OR</span>
          <span />
        </div>

        <button
          type="button"
          className="login-screen__otp-btn"
          onClick={() => navigate("/home")}
        >
          <Smartphone size={18} />
          Login with OTP
        </button>

        <button type="button" className="login-screen__dispatcher">
          <span className="login-screen__dispatcher-icon">
            <Headset size={20} />
          </span>
          <span className="login-screen__dispatcher-text">
            <strong>Contact Dispatcher</strong>
            <span>Need help? Call support</span>
          </span>
          <ChevronRight size={20} className="login-screen__dispatcher-chevron" />
        </button>
      </div>
    </div>
  );
}
