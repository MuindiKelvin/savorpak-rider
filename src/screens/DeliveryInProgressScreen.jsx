import { useNavigate } from "react-router-dom";
import { MapPin, Phone, MessageCircle, ShieldCheck, Flag } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import DeliveryStepper from "../components/DeliveryStepper";
import MapView from "../components/MapView";
import { useAppData } from "../context/AppDataContext";
import "./NavigateScreens.css";

export default function DeliveryInProgressScreen() {
  const navigate = useNavigate();
  const { activeLoad, advanceStage } = useAppData();

  if (!activeLoad) {
    navigate("/home");
    return null;
  }

  const handleMarkArrived = () => {
    advanceStage("atcustomer");
    navigate(`/load/${activeLoad.id}/customer-arrival`);
  };

  return (
    <div className="app-screen navigate-screen">
      <ScreenHeader title="Delivery In Progress" />

      <div className="app-screen-scroll navigate-screen__body">
        <DeliveryStepper currentStage="delivering" />

        <div className="navigate-screen__info-row">
          <div>
            <span>Load ID</span>
            <strong>{activeLoad.id}</strong>
            <span className="navigate-screen__info-sub">On Delivery</span>
          </div>
          <div>
            <span>Earnings</span>
            <strong className="navigate-screen__earn-text">KES {activeLoad.earnings.toFixed(2)}</strong>
            <span className="navigate-screen__info-sub">Total Earnings</span>
          </div>
          <div>
            <span>Delivery Deadline</span>
            <strong className="navigate-screen__deadline-text">{activeLoad.delivery.time}</strong>
            <span className="navigate-screen__info-sub">{activeLoad.delivery.date}</span>
          </div>
        </div>

        <div className="navigate-screen__map-wrap">
          <MapView
            destinationLabel={`${activeLoad.delivery.area}\n${activeLoad.delivery.place}`}
            showLayers
          />
        </div>

        <div className="navigate-screen__info-row">
          <div>
            <span>Distance Remaining</span>
            <strong>{activeLoad.delivery.distanceKm} km</strong>
            <span className="navigate-screen__info-sub">to customer</span>
          </div>
          <div>
            <span>Estimated Arrival</span>
            <strong>{activeLoad.delivery.durationMin} min</strong>
            <span className="navigate-screen__info-sub">10:15 AM</span>
          </div>
          <div>
            <span>Next Step</span>
            <strong className="navigate-screen__next-step">Head north</strong>
            <span className="navigate-screen__info-sub">Continue 6.2 km</span>
          </div>
        </div>

        <a
          className="navigate-screen__gmaps-btn"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            activeLoad.delivery.area + " " + activeLoad.delivery.address
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          <MapPin size={18} />
          Open in Google Maps
        </a>

        <div className="navigate-screen__customer-card">
          <div className="navigate-screen__customer-info">
            <strong>{activeLoad.customer.name}</strong>
            <span>{activeLoad.customer.phone}</span>
            <span>{activeLoad.customer.preferredContact}</span>
          </div>
          <div className="navigate-screen__customer-actions">
            <button type="button">
              <Phone size={14} /> Call
            </button>
            <button type="button">
              <MessageCircle size={14} /> Chat
            </button>
          </div>
        </div>

        <div className="navigate-screen__safety-row">
          <div className="navigate-screen__safety-box">
            <strong>
              <ShieldCheck size={16} /> Safety First
            </strong>
            <p>Do not share your OTP or personal details. Report any issues immediately.</p>
            <button type="button">Report Issue</button>
          </div>
        </div>

        <div className="navigate-screen__load-details">
          <div>
            <span>Deliver to Customer</span>
            <strong>
              {activeLoad.deliverBottles} × 19L Full Bottles ({activeLoad.deliverBottles * 19}L)
            </strong>
          </div>
          <div>
            <span>Collect from Customer</span>
            <strong>{activeLoad.collectBottles} × Empty Bottles (19L Each)</strong>
          </div>
        </div>

        <div className="navigate-screen__load-reminder">
          <Flag size={15} />
          <span>Reminder: You will collect {activeLoad.collectBottles} empty bottles from the customer.</span>
        </div>

        <button className="navigate-screen__mark-arrived-btn" onClick={handleMarkArrived} type="button">
          <MapPin size={18} />
          <span>
            Mark Arrived
            <small>I have reached the customer</small>
          </span>
        </button>
      </div>
    </div>
  );
}
