import { useNavigate } from "react-router-dom";
import { MapPin, Phone, MessageCircle, ArrowRight, AlertTriangle, Home as HomeIcon } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import DeliveryStepper from "../components/DeliveryStepper";
import { useAppData } from "../context/AppDataContext";
import "./CustomerArrivalScreen.css";

export default function CustomerArrivalScreen() {
  const navigate = useNavigate();
  const { activeLoad } = useAppData();

  if (!activeLoad) {
    navigate("/home");
    return null;
  }

  return (
    <div className="app-screen customer-arrival-screen">
      <ScreenHeader title="Customer Arrival" />

      <div className="app-screen-scroll customer-arrival-screen__body">
        <DeliveryStepper currentStage="atcustomer" />

        <div className="customer-arrival-screen__customer-card">
          <div className="customer-arrival-screen__avatar">
            <MapPin size={22} />
          </div>
          <div>
            <strong>{activeLoad.customer.name}</strong>
            <span>
              <MapPin size={13} /> {activeLoad.delivery.area}, {activeLoad.delivery.place.split(",")[0]}
            </span>
            <span>
              <HomeIcon size={13} /> {activeLoad.customer.notes}
            </span>
          </div>
        </div>

        <div className="customer-arrival-screen__contact-row">
          <a className="customer-arrival-screen__call-btn" href={`tel:${activeLoad.customer.phone.replace(/\s/g, "")}`}>
            <Phone size={17} />
            Call Customer
          </a>
          <a
            className="customer-arrival-screen__whatsapp-btn"
            href={`https://wa.me/254${activeLoad.customer.phone.replace(/\D/g, "").slice(1)}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} />
            WhatsApp
          </a>
        </div>

        <h2 className="customer-arrival-screen__h2">ORDER SUMMARY</h2>
        <div className="customer-arrival-screen__order-row">
          <div className="customer-arrival-screen__order-col">
            <span>Deliver to Customer</span>
            <strong>
              {activeLoad.deliverBottles} × 19L
              <br />
              Full Bottles
            </strong>
            <span className="customer-arrival-screen__order-sub">(19L Each)</span>
          </div>
          <div className="customer-arrival-screen__order-col customer-arrival-screen__order-col--collect">
            <span>Collect from Customer</span>
            <strong>
              {activeLoad.collectBottles} × Empty
              <br />
              Bottles
            </strong>
            <span className="customer-arrival-screen__order-sub">(19L Each)</span>
          </div>
        </div>

        <button
          className="customer-arrival-screen__exchange-btn"
          onClick={() => navigate(`/load/${activeLoad.id}/bottle-exchange`)}
          type="button"
        >
          <ArrowRight size={18} />
          <span>
            Begin Bottle Exchange
            <small>Proceed to verify bottles</small>
          </span>
        </button>

        <button className="customer-arrival-screen__unavailable-btn" type="button">
          <AlertTriangle size={15} />
          Customer Not Available?
        </button>
        <p className="customer-arrival-screen__unavailable-sub">
          Report an issue if the customer is not available.
        </p>
      </div>
    </div>
  );
}
