import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle2, Navigation, ClipboardList, Flag } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import DeliveryStepper from "../components/DeliveryStepper";
import { useAppData } from "../context/AppDataContext";
import "./LoadAcceptedScreen.css";

export default function LoadAcceptedScreen() {
  const navigate = useNavigate();
  const { loadId } = useParams();
  const { loads } = useAppData();
  const load = loads.find((l) => l.id === loadId);

  if (!load) {
    navigate("/load-board");
    return null;
  }

  return (
    <div className="app-screen load-accepted-screen">
      <ScreenHeader title="Load Accepted" />

      <div className="app-screen-scroll load-accepted-screen__body">
        <div className="load-accepted-screen__banner">
          <CheckCircle2 size={36} className="load-accepted-screen__banner-icon" />
          <div className="load-accepted-screen__banner-text">
            <strong>Load Accepted Successfully!</strong>
            <span>You can now proceed to the pickup location.</span>
          </div>
          <span className="load-accepted-screen__banner-id">{load.id}</span>
        </div>

        <h2 className="load-accepted-screen__h2">DELIVERY PROGRESS</h2>
        <DeliveryStepper currentStage="accepted" />

        <div className="load-accepted-screen__earnings-row">
          <div className="load-accepted-screen__earnings-block">
            <span>EARNINGS</span>
            <strong>KES {load.earnings.toFixed(2)}</strong>
            <span className="load-accepted-screen__earnings-sub">Total Earnings</span>
          </div>
          <div className="load-accepted-screen__summary-block">
            <span>LOAD SUMMARY</span>
            <div className="load-accepted-screen__summary-items">
              <span>
                <ClipboardList size={15} /> {load.refills} Refills (19L Each)
              </span>
              <span>
                <Flag size={15} /> Collect {load.collectBottles} Empty Bottles
              </span>
            </div>
          </div>
        </div>

        <h2 className="load-accepted-screen__h2">PICKUP LOCATION</h2>
        <div className="load-accepted-screen__location-card">
          <span className="load-accepted-screen__pin load-accepted-screen__pin--blue" />
          <div className="load-accepted-screen__location-text">
            <strong>{load.pickup.area}</strong>
            <span>{load.pickup.place}</span>
            <span>{load.pickup.address}</span>
            <div className="load-accepted-screen__date-chips">
              <span>{load.pickup.date}</span>
              <span>{load.pickup.time}</span>
            </div>
          </div>
          <div className="load-accepted-screen__distance-chip">
            <Navigation size={13} />
            {load.pickup.distanceKm} km
            <span>Est. {load.pickup.durationMin} min</span>
          </div>
        </div>

        <h2 className="load-accepted-screen__h2 load-accepted-screen__h2--red">DELIVERY LOCATION</h2>
        <div className="load-accepted-screen__location-card">
          <span className="load-accepted-screen__pin load-accepted-screen__pin--red" />
          <div className="load-accepted-screen__location-text">
            <strong>{load.delivery.area}</strong>
            <span>{load.delivery.place}</span>
            <span>{load.delivery.address}</span>
            <div className="load-accepted-screen__date-chips load-accepted-screen__date-chips--red">
              <span>{load.delivery.date}</span>
              <span>{load.delivery.time}</span>
            </div>
          </div>
          <div className="load-accepted-screen__distance-chip load-accepted-screen__distance-chip--red">
            <Navigation size={13} />
            {load.delivery.distanceKm} km
            <span>Est. {load.delivery.durationMin} min</span>
          </div>
        </div>

        <h2 className="load-accepted-screen__h2">BOTTLE EXCHANGE</h2>
        <div className="load-accepted-screen__exchange-row">
          <div>
            <span className="load-accepted-screen__exchange-label">Deliver</span>
            <strong>{load.deliverBottles} Full Bottles</strong>
            <span className="load-accepted-screen__exchange-sub">19L Each</span>
          </div>
          <div>
            <span className="load-accepted-screen__exchange-label">Collect</span>
            <strong>{load.collectBottles} Empty Bottles</strong>
            <span className="load-accepted-screen__exchange-sub">From Customer</span>
          </div>
        </div>

        <div className="load-accepted-screen__reminder">
          <strong>Important Reminder</strong>
          <p>Ensure you collect {load.collectBottles} empty bottles from the customer and complete proof of delivery.</p>
        </div>

        <h2 className="load-accepted-screen__h2">CUSTOMER INFORMATION</h2>
        <div className="load-accepted-screen__customer-grid">
          <div className="load-accepted-screen__customer-info">
            <div>
              <span>Customer</span>
              <strong>{load.customer.name}</strong>
            </div>
            <div>
              <span>Phone</span>
              <strong>{load.customer.phone}</strong>
            </div>
            <div>
              <span>Preferred Contact</span>
              <strong>{load.customer.preferredContact}</strong>
            </div>
            <div>
              <span>Delivery Notes</span>
              <strong>{load.customer.notes}</strong>
            </div>
          </div>
          <div className="load-accepted-screen__safety-box">
            <strong>Safety First</strong>
            <p>Do not share your OTP or personal details. Report any issues immediately.</p>
            <button type="button">Report Issue</button>
          </div>
        </div>
      </div>

      <div className="load-accepted-screen__actions">
        <button
          className="load-accepted-screen__start-btn"
          onClick={() => navigate("/delivery/navigate-pickup")}
          type="button"
        >
          <Navigation size={18} />
          Start Trip to Pickup
        </button>
        <button
          className="load-accepted-screen__view-btn"
          onClick={() => navigate(`/load/${load.id}`)}
          type="button"
        >
          <ClipboardList size={18} />
          View Load Details
        </button>
      </div>
    </div>
  );
}
