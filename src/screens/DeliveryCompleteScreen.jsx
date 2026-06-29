import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CheckCircle2, ClipboardList, Home as HomeIcon, Wallet, Clock, MapPin } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import { useAppData } from "../context/AppDataContext";
import "./DeliveryCompleteScreen.css";

export default function DeliveryCompleteScreen() {
  const navigate = useNavigate();
  const { loadId } = useParams();
  const location = useLocation();
  const { loads, lastCompletion } = useAppData();

  const load = loads.find((l) => l.id === loadId) || lastCompletion?.load;
  const bottlesReceived =
    location.state?.bottlesReceived ?? lastCompletion?.bottlesReceived ?? load?.collectBottles ?? 0;

  if (!load) {
    navigate("/home");
    return null;
  }

  return (
    <div className="app-screen delivery-complete-screen">
      <ScreenHeader title="Delivery Complete" closeIcon onBack={() => navigate("/home")} />

      <div className="app-screen-scroll delivery-complete-screen__body">
        <div className="delivery-complete-screen__success">
          <div className="delivery-complete-screen__check">
            <CheckCircle2 size={48} />
          </div>
          <h1>Delivery Completed!</h1>
          <p>Great job! This delivery has been recorded.</p>
        </div>

        <div className="delivery-complete-screen__id-row">
          <div>
            <span>Load ID</span>
            <strong>{load.id}</strong>
          </div>
          <div>
            <span>Date</span>
            <strong>{load.pickup.date}</strong>
          </div>
        </div>

        <h2 className="delivery-complete-screen__h2">Delivery Summary</h2>
        <div className="delivery-complete-screen__summary-row">
          <div>
            <span>Delivered</span>
            <strong>
              {load.deliverBottles} × 19L
              <br />
              Full Bottles
            </strong>
          </div>
          <div>
            <span>Received</span>
            <strong>
              {bottlesReceived}
              <br />
              Empty Bottles
            </strong>
          </div>
        </div>

        <h2 className="delivery-complete-screen__h2">Earnings</h2>
        <div className="delivery-complete-screen__earnings-row">
          <div className="delivery-complete-screen__earnings-icon">
            <Wallet size={20} />
          </div>
          <div className="delivery-complete-screen__earnings-text">
            <span>Earnings Added</span>
            <strong>KES {load.earnings}</strong>
          </div>
        </div>

        <h2 className="delivery-complete-screen__h2">Completion Details</h2>
        <div className="delivery-complete-screen__details-row">
          <div>
            <Clock size={16} />
            <div>
              <span>Delivery Time</span>
              <strong>{lastCompletion?.time || "10:14 AM"}</strong>
            </div>
          </div>
          <div>
            <MapPin size={16} />
            <div>
              <span>Location</span>
              <strong>{load.delivery.area}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="delivery-complete-screen__actions">
        <button
          className="delivery-complete-screen__board-btn"
          onClick={() => navigate("/load-board")}
          type="button"
        >
          <ClipboardList size={18} />
          Back to Load Board
        </button>
        <button
          className="delivery-complete-screen__dashboard-btn"
          onClick={() => navigate("/home")}
          type="button"
        >
          <HomeIcon size={18} />
          Back to My Dashboard
        </button>
      </div>
    </div>
  );
}
