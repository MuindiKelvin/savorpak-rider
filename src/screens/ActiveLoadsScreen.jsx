import { useNavigate } from "react-router-dom";
import { Navigation, Info } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import BottomNav from "../components/BottomNav";
import { useAppData } from "../context/AppDataContext";
import "./ActiveLoadsScreen.css";

const PRIORITY_STYLES = {
  Urgent: { dot: "active-loads-screen__dot--red", text: "active-loads-screen__priority--red" },
  Priority: { dot: "active-loads-screen__dot--orange", text: "active-loads-screen__priority--orange" },
  Scheduled: { dot: "active-loads-screen__dot--green", text: "active-loads-screen__priority--green" },
};

export default function ActiveLoadsScreen() {
  const navigate = useNavigate();
  const { acceptedLoads, activeLoad } = useAppData();

  const currentlyWorking = activeLoad || acceptedLoads[0];
  const upcoming = acceptedLoads.filter((l) => l.id !== currentlyWorking?.id);

  return (
    <div className="app-screen active-loads-screen">
      <ScreenHeader title="My Active Loads" />

      <div className="app-screen-scroll active-loads-screen__body">
        <div className="active-loads-screen__top-row">
          <div>
            <span>Active Loads</span>
            <strong>{acceptedLoads.length} loads assigned</strong>
          </div>
          <div>
            <span>Last updated</span>
            <strong>Today, 9:41 AM</strong>
          </div>
        </div>

        {currentlyWorking ? (
          <>
            <h2 className="active-loads-screen__h2">
              <Navigation size={15} /> Currently Working On
            </h2>
            <p className="active-loads-screen__h2-sub">Continue your in-progress delivery.</p>

            <div className="active-loads-screen__card active-loads-screen__card--current">
              <div className="active-loads-screen__card-top">
                <span className="active-loads-screen__load-id">LOAD ID {currentlyWorking.id}</span>
                <span className="active-loads-screen__status-badge active-loads-screen__status-badge--delivering">
                  Delivering
                </span>
              </div>
              <div className="active-loads-screen__card-grid">
                <div>
                  <span>Area</span>
                  <strong>{currentlyWorking.delivery.area}</strong>
                  <span className="active-loads-screen__card-sub">{currentlyWorking.delivery.county}</span>
                </div>
                <div>
                  <span>Bottles</span>
                  <strong>{currentlyWorking.deliverBottles} × 19L</strong>
                  <span className="active-loads-screen__card-sub">Full Bottles</span>
                </div>
                <div>
                  <span>Priority</span>
                  <strong className={PRIORITY_STYLES[currentlyWorking.priority]?.text}>
                    <span className={`active-loads-screen__dot ${PRIORITY_STYLES[currentlyWorking.priority]?.dot}`} />
                    {currentlyWorking.priority}
                  </strong>
                  <span className="active-loads-screen__card-sub">Earn KES {currentlyWorking.earnings}</span>
                </div>
              </div>
              <button
                className="active-loads-screen__continue-btn"
                onClick={() => navigate("/delivery/navigate-pickup")}
                type="button"
              >
                <Navigation size={16} />
                Continue Delivery
              </button>
            </div>
          </>
        ) : (
          <div className="active-loads-screen__empty">
            You have no active loads. Visit the Load Board to accept one.
          </div>
        )}

        {upcoming.length > 0 && (
          <>
            <h2 className="active-loads-screen__h2 active-loads-screen__h2--upcoming">Upcoming Loads</h2>
            <p className="active-loads-screen__h2-sub">Loads assigned to you. Pickup required.</p>

            {upcoming.map((load) => (
              <div className="active-loads-screen__card" key={load.id}>
                <div className="active-loads-screen__card-top">
                  <span className="active-loads-screen__load-id">LOAD ID {load.id}</span>
                  <span className="active-loads-screen__status-badge active-loads-screen__status-badge--awaiting">
                    Awaiting Pickup
                  </span>
                </div>
                <div className="active-loads-screen__card-grid">
                  <div>
                    <span>Area</span>
                    <strong>{load.delivery.area}</strong>
                    <span className="active-loads-screen__card-sub">{load.delivery.county}</span>
                  </div>
                  <div>
                    <span>Bottles</span>
                    <strong>{load.deliverBottles} × 19L</strong>
                    <span className="active-loads-screen__card-sub">Full Bottles</span>
                  </div>
                  <div>
                    <span>Priority</span>
                    <strong className={PRIORITY_STYLES[load.priority]?.text}>
                      <span className={`active-loads-screen__dot ${PRIORITY_STYLES[load.priority]?.dot}`} />
                      {load.priority}
                    </strong>
                    <span className="active-loads-screen__card-sub">Earn KES {load.earnings}</span>
                  </div>
                </div>
                <button
                  className="active-loads-screen__navigate-btn"
                  onClick={() => navigate(`/load/${load.id}`)}
                  type="button"
                >
                  <Navigation size={16} />
                  Navigate to Pickup
                </button>
              </div>
            ))}
          </>
        )}

        <div className="active-loads-screen__legend">
          <Info size={14} />
          <span className="active-loads-screen__legend-item">
            <span className="active-loads-screen__dot active-loads-screen__dot--red" /> Urgent &ndash; Pick up next
          </span>
          <span className="active-loads-screen__legend-item">
            <span className="active-loads-screen__dot active-loads-screen__dot--orange" /> Priority &ndash; Pick up soon
          </span>
          <span className="active-loads-screen__legend-item">
            <span className="active-loads-screen__dot active-loads-screen__dot--green" /> Scheduled &ndash; Pick up as planned
          </span>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
