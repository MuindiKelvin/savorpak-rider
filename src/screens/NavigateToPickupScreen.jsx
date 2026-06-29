import { useNavigate } from "react-router-dom";
import { MapPin, CheckCircle2, Info, Droplets, CornerUpRight, ArrowUpRight } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import DeliveryStepper from "../components/DeliveryStepper";
import MapView from "../components/MapView";
import { useAppData } from "../context/AppDataContext";
import "./NavigateScreens.css";

export default function NavigateToPickupScreen() {
  const navigate = useNavigate();
  const { activeLoad, advanceStage } = useAppData();

  if (!activeLoad) {
    navigate("/home");
    return null;
  }

  const handleArrived = () => {
    advanceStage("atpickup");
    navigate(`/load/${activeLoad.id}/pickup-verification`);
  };

  return (
    <div className="app-screen navigate-screen">
      <ScreenHeader title="Navigate to Pickup" />

      <div className="app-screen-scroll navigate-screen__body">
        <DeliveryStepper currentStage="enroute" />

        <div className="navigate-screen__info-row">
          <div>
            <span>Distance Remaining</span>
            <strong>{activeLoad.pickup.distanceKm} km</strong>
            <span className="navigate-screen__info-sub">to pickup</span>
          </div>
          <div>
            <span>Est. Arrival Time</span>
            <strong>{activeLoad.pickup.durationMin} min</strong>
            <span className="navigate-screen__info-sub">10:16 AM</span>
          </div>
          <div>
            <span>Pickup Time</span>
            <strong>{activeLoad.pickup.time}</strong>
            <span className="navigate-screen__info-sub">{activeLoad.pickup.date}</span>
          </div>
        </div>

        <div className="navigate-screen__map-wrap">
          <MapView
            originLabel={`${activeLoad.pickup.place}\n${activeLoad.pickup.address}`}
          />
        </div>

        <div className="navigate-screen__directions">
          <div className="navigate-screen__direction-row">
            <span className="navigate-screen__direction-icon">
              <CornerUpRight size={18} />
            </span>
            <div className="navigate-screen__direction-text">
              <strong>Head north on Enterprise Road</strong>
              <span>Continue for 5.2 km</span>
            </div>
            <span className="navigate-screen__direction-dist">5.2 km</span>
          </div>
          <div className="navigate-screen__direction-row navigate-screen__direction-row--muted">
            <span className="navigate-screen__direction-icon navigate-screen__direction-icon--muted">
              <ArrowUpRight size={18} />
            </span>
            <div className="navigate-screen__direction-text">
              <span>Then turn right onto Mombasa Road (A104)</span>
            </div>
            <span className="navigate-screen__direction-dist">4.3 km</span>
          </div>
        </div>

        <div className="navigate-screen__tip">
          <Info size={15} />
          <span>Please drive safely and follow road rules.</span>
        </div>

        <a
          className="navigate-screen__gmaps-btn"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            activeLoad.pickup.place + " " + activeLoad.pickup.address
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          <MapPin size={18} />
          Open in Google Maps
        </a>

        <button className="navigate-screen__arrived-btn" onClick={handleArrived} type="button">
          <CheckCircle2 size={18} />
          <span>
            I Have Arrived at Pickup
            <small>{activeLoad.pickup.place}</small>
          </span>
        </button>

        <div className="navigate-screen__reminder">
          <Droplets size={20} className="navigate-screen__reminder-icon" />
          <p>
            You will deliver {activeLoad.deliverBottles} full bottles (19L each) and collect{" "}
            {activeLoad.collectBottles} empty bottles from the customer.
          </p>
          <button onClick={() => navigate(`/load/${activeLoad.id}`)} type="button">
            View Load Details
          </button>
        </div>
      </div>
    </div>
  );
}
