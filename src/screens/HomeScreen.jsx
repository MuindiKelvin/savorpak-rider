import { useNavigate } from "react-router-dom";
import {
  Bell,
  Package,
  ClipboardCheck,
  CheckCircle2,
  Wallet,
  ChevronRight,
  ClipboardList,
  Truck,
  User,
  ShieldCheck,
} from "lucide-react";
import StatusBar from "../components/StatusBar";
import BottomNav from "../components/BottomNav";
import { useAppData } from "../context/AppDataContext";
import "./HomeScreen.css";

export default function HomeScreen() {
  const navigate = useNavigate();
  const { rider, isOnline, setIsOnline, todaySummary, acceptedLoads } = useAppData();

  const currentActive = acceptedLoads[0];

  return (
    <div className="app-screen home-screen">
      <div className="home-screen__header">
        <StatusBar />
        <div className="home-screen__top-row">
          <div className="home-screen__greeting">
            <span>Good morning,</span>
            <strong>{rider.name} 👋</strong>
          </div>
          <button className="home-screen__bell" aria-label="Notifications" type="button">
            <Bell size={22} />
            <span className="home-screen__bell-badge">3</span>
          </button>
        </div>
      </div>

      <div className="app-screen-scroll home-screen__body">
        <div className="home-screen__online-card">
          <div>
            <div className="home-screen__online-status">
              <span className="home-screen__online-dot" />
              You are {isOnline ? "Online" : "Offline"}
            </div>
            <p className="home-screen__online-sub">
              {isOnline ? "Ready to receive loads" : "Go online to receive loads"}
            </p>
          </div>
          <button
            className={`home-screen__toggle ${isOnline ? "home-screen__toggle--on" : ""}`}
            onClick={() => setIsOnline((v) => !v)}
            aria-pressed={isOnline}
            aria-label="Toggle online status"
            type="button"
          >
            <span className="home-screen__toggle-knob" />
          </button>
        </div>

        <h2 className="home-screen__section-title">TODAY'S SUMMARY</h2>
        <div className="home-screen__stats">
          <div className="home-screen__stat">
            <div className="home-screen__stat-icon home-screen__stat-icon--blue">
              <Package size={20} />
            </div>
            <span className="home-screen__stat-label">Available Loads</span>
            <span className="home-screen__stat-value">{todaySummary.available}</span>
          </div>
          <div className="home-screen__stat">
            <div className="home-screen__stat-icon home-screen__stat-icon--orange">
              <ClipboardCheck size={20} />
            </div>
            <span className="home-screen__stat-label">Accepted Loads</span>
            <span className="home-screen__stat-value home-screen__stat-value--orange">
              {todaySummary.accepted}
            </span>
          </div>
          <div className="home-screen__stat">
            <div className="home-screen__stat-icon home-screen__stat-icon--green">
              <CheckCircle2 size={20} />
            </div>
            <span className="home-screen__stat-label">Completed Loads</span>
            <span className="home-screen__stat-value home-screen__stat-value--green">
              {todaySummary.completed}
            </span>
          </div>
          <div className="home-screen__stat">
            <div className="home-screen__stat-icon home-screen__stat-icon--purple">
              <Wallet size={20} />
            </div>
            <span className="home-screen__stat-label">Earnings Today</span>
            <span className="home-screen__stat-value home-screen__stat-value--purple">
              KES {todaySummary.earnings.toLocaleString()}
            </span>
          </div>
        </div>

        {currentActive && (
          <div className="home-screen__active-card">
            <div className="home-screen__active-head">
              <span className="home-screen__active-title">CURRENT ACTIVE LOAD</span>
            </div>
            <div className="home-screen__active-id-row">
              <span className="home-screen__active-id">{currentActive.id}</span>
              <span className="home-screen__active-badge">In Progress</span>
            </div>
            <div className="home-screen__active-grid">
              <div className="home-screen__active-route">
                <div className="home-screen__route-row">
                  <span className="home-screen__pin home-screen__pin--blue" />
                  <div>
                    <span className="home-screen__route-label">Pickup</span>
                    <strong>{currentActive.pickup.area}</strong>
                    <span className="home-screen__route-sub">
                      {currentActive.pickup.date} • {currentActive.pickup.time}
                    </span>
                  </div>
                </div>
                <div className="home-screen__route-dotted" />
                <div className="home-screen__route-row">
                  <span className="home-screen__pin home-screen__pin--red" />
                  <div>
                    <span className="home-screen__route-label">Delivery</span>
                    <strong>{currentActive.delivery.area}</strong>
                    <span className="home-screen__route-sub">{currentActive.delivery.time}</span>
                  </div>
                </div>
              </div>
              <div className="home-screen__active-summary">
                <span className="home-screen__active-summary-title">Order Summary</span>
                <p>
                  {currentActive.refills} × 19L Refills
                  <br />
                  Customer has {currentActive.collectBottles} empty bottles to exchange
                </p>
                <div className="home-screen__active-earnings">
                  <span>Earnings</span>
                  <strong>KES {currentActive.earnings.toFixed(2)}</strong>
                </div>
              </div>
            </div>
            <button
              className="home-screen__continue-btn"
              onClick={() => navigate("/delivery/navigate-pickup")}
              type="button"
            >
              Continue Delivery
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        <h2 className="home-screen__section-title">QUICK ACTIONS</h2>
        <div className="home-screen__quick-actions">
          <button className="home-screen__quick-action" onClick={() => navigate("/load-board")} type="button">
            <ClipboardList size={22} className="home-screen__quick-icon home-screen__quick-icon--blue" />
            <span>View Load Board</span>
          </button>
          <button className="home-screen__quick-action" onClick={() => navigate("/active-loads")} type="button">
            <Truck size={22} className="home-screen__quick-icon home-screen__quick-icon--green" />
            <span>My Active Loads</span>
          </button>
          <button className="home-screen__quick-action" onClick={() => navigate("/earnings")} type="button">
            <Wallet size={22} className="home-screen__quick-icon home-screen__quick-icon--purple" />
            <span>Earnings</span>
          </button>
          <button className="home-screen__quick-action" onClick={() => navigate("/profile")} type="button">
            <User size={22} className="home-screen__quick-icon home-screen__quick-icon--navy" />
            <span>Profile</span>
          </button>
        </div>

        <div className="home-screen__safety-card">
          <div className="home-screen__safety-icon">
            <ShieldCheck size={28} />
          </div>
          <div className="home-screen__safety-text">
            <strong>Stay Safe on the Road</strong>
            <p>Your safety is our priority. Always wear your helmet and follow traffic rules.</p>
          </div>
          <button className="home-screen__safety-btn" type="button">
            Learn More
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
