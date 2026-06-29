import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, RotateCcw, CheckCircle2 } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import DeliveryStepper from "../components/DeliveryStepper";
import { useAppData } from "../context/AppDataContext";
import "./BottleExchangeScreen.css";

export default function BottleExchangeScreen() {
  const navigate = useNavigate();
  const { activeLoad, completeDelivery } = useAppData();
  const [count, setCount] = useState(activeLoad ? activeLoad.collectBottles : 0);

  if (!activeLoad) {
    navigate("/home");
    return null;
  }

  const handleConfirm = () => {
    completeDelivery(activeLoad.id, count);
    navigate(`/load/${activeLoad.id}/complete`, { state: { bottlesReceived: count } });
  };

  return (
    <div className="app-screen bottle-exchange-screen">
      <ScreenHeader title="Bottle Exchange" />

      <div className="app-screen-scroll bottle-exchange-screen__body">
        <DeliveryStepper currentStage="atcustomer" />

        <div className="bottle-exchange-screen__delivered-card">
          <div className="bottle-exchange-screen__bottle-icon">
            <RotateCcw size={22} />
          </div>
          <div>
            <strong>Order Summary</strong>
            <span>Delivered to Customer</span>
            <span className="bottle-exchange-screen__delivered-amount">
              {activeLoad.deliverBottles} × 19L Full Bottles
            </span>
          </div>
        </div>

        <div className="bottle-exchange-screen__question-card">
          <div className="bottle-exchange-screen__question-icon">
            <RotateCcw size={26} />
          </div>
          <strong>How many empty bottles did you receive?</strong>
          <p>Please count the empty bottles received from the customer.</p>

          <div className="bottle-exchange-screen__counter">
            <button
              onClick={() => setCount((c) => Math.max(0, c - 1))}
              type="button"
              aria-label="Decrease count"
            >
              <Minus size={20} />
            </button>
            <span>{count}</span>
            <button onClick={() => setCount((c) => c + 1)} type="button" aria-label="Increase count">
              <Plus size={20} />
            </button>
          </div>

          <span className="bottle-exchange-screen__expected">
            Expected: <strong>{activeLoad.collectBottles}</strong>
          </span>
        </div>
      </div>

      <div className="bottle-exchange-screen__actions">
        <button className="bottle-exchange-screen__confirm-btn" onClick={handleConfirm} type="button">
          <CheckCircle2 size={18} />
          <span>
            Confirm Exchange
            <small>Complete delivery</small>
          </span>
        </button>
      </div>
    </div>
  );
}
