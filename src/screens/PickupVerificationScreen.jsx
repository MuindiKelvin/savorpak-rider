import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, KeyRound, QrCode, CheckCircle2, User2 } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import DeliveryStepper from "../components/DeliveryStepper";
import { useAppData } from "../context/AppDataContext";
import "./PickupVerificationScreen.css";

export default function PickupVerificationScreen() {
  const navigate = useNavigate();
  const { activeLoad, pin, advanceStage, rider } = useAppData();
  const [tab, setTab] = useState("pin");
  const [enteredPin, setEnteredPin] = useState(["", "", "", ""]);
  const [confirmedByDispatcher, setConfirmedByDispatcher] = useState(false);

  if (!activeLoad) {
    navigate("/home");
    return null;
  }

  const pinDigits = pin.padStart(4, "0").split("");
  const isPinComplete = enteredPin.every((d) => d !== "");
  const canConfirm = confirmedByDispatcher || isPinComplete;

  const handleDigitChange = (idx, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...enteredPin];
    next[idx] = value;
    setEnteredPin(next);
    if (value && idx < 3) {
      const el = document.getElementById(`pin-${idx + 1}`);
      el?.focus();
    }
  };

  const handleConfirmPickup = () => {
    advanceStage("delivering");
    navigate("/delivery/in-progress");
  };

  return (
    <div className="app-screen pickup-verification-screen">
      <ScreenHeader title="Pickup Verification" />

      <div className="app-screen-scroll pickup-verification-screen__body">
        <DeliveryStepper currentStage="atpickup" />

        <div className="pickup-verification-screen__info-card">
          <div>
            <span>Load ID</span>
            <strong className="pickup-verification-screen__id">{activeLoad.id}</strong>
            <span className="pickup-verification-screen__avail-badge">Available</span>
          </div>
          <div>
            <span>Rider</span>
            <strong>
              <User2 size={13} /> {rider.fullName}
            </strong>
            <span className="pickup-verification-screen__sub">Rider ID: {rider.id}</span>
          </div>
          <div>
            <span>Pickup Date</span>
            <strong>{activeLoad.pickup.date}</strong>
            <span className="pickup-verification-screen__sub">Actual: {activeLoad.pickup.time}</span>
          </div>
        </div>

        <div className="pickup-verification-screen__location">
          <strong>Pickup Location</strong>
          <p>
            {activeLoad.pickup.place} <br /> {activeLoad.pickup.address}
          </p>
        </div>

        <div className="pickup-verification-screen__tip">
          Please verify the load and complete pickup confirmation with the dispatcher.
        </div>

        <h2 className="pickup-verification-screen__h2">LOAD CONTENTS</h2>
        <div className="pickup-verification-screen__contents">
          <div className="pickup-verification-screen__content-col">
            <span>Deliver</span>
            <strong>
              {activeLoad.deliverBottles} × 19L
              <br />
              Full Bottles
            </strong>
            <span className="pickup-verification-screen__content-sub">To Customer</span>
          </div>
          <div className="pickup-verification-screen__content-col pickup-verification-screen__content-col--collect">
            <span>Collect Later</span>
            <strong>
              {activeLoad.collectBottles} × Empty
              <br />
              Bottles
            </strong>
            <span className="pickup-verification-screen__content-sub">From Customer</span>
          </div>
        </div>

        <div className="pickup-verification-screen__reminder">
          You will collect {activeLoad.collectBottles} empty bottles from the customer during delivery.
        </div>

        <h2 className="pickup-verification-screen__h2">VERIFICATION</h2>
        <p className="pickup-verification-screen__verify-sub">
          Get verification from the dispatcher to confirm pickup.
        </p>

        <div className="pickup-verification-screen__tabs">
          <button
            className={`pickup-verification-screen__tab ${tab === "pin" ? "pickup-verification-screen__tab--active" : ""}`}
            onClick={() => setTab("pin")}
            type="button"
          >
            <KeyRound size={16} /> PIN Verification
          </button>
          <button
            className={`pickup-verification-screen__tab ${tab === "qr" ? "pickup-verification-screen__tab--active" : ""}`}
            onClick={() => setTab("qr")}
            type="button"
          >
            <QrCode size={16} /> QR Code Scan
          </button>
        </div>

        {tab === "pin" ? (
          <div className="pickup-verification-screen__pin-block">
            <p>Enter 4-digit PIN provided by dispatcher</p>
            <div className="pickup-verification-screen__pin-inputs">
              {enteredPin.map((digit, idx) => (
                <input
                  key={idx}
                  id={`pin-${idx}`}
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  placeholder={pinDigits[idx]}
                  aria-label={`PIN digit ${idx + 1}`}
                />
              ))}
            </div>
            <span className="pickup-verification-screen__pin-note">
              <ShieldCheck size={13} /> This PIN changes for every load for security.
            </span>
            <div className="pickup-verification-screen__or">or</div>
            <button
              className="pickup-verification-screen__dispatcher-btn"
              onClick={() => setConfirmedByDispatcher(true)}
              type="button"
            >
              <User2 size={16} />
              {confirmedByDispatcher ? "Confirmed by Dispatcher ✓" : "Confirmed by Dispatcher"}
            </button>
          </div>
        ) : (
          <div className="pickup-verification-screen__qr-block">
            <div className="pickup-verification-screen__qr-frame">
              <QrCode size={64} />
            </div>
            <p>Ask the dispatcher to scan this code, or scan theirs.</p>
          </div>
        )}
      </div>

      <div className="pickup-verification-screen__actions">
        <button
          className="pickup-verification-screen__confirm-btn"
          onClick={handleConfirmPickup}
          disabled={!canConfirm}
          type="button"
        >
          <CheckCircle2 size={18} />
          Confirm Pickup
        </button>
        <span className="pickup-verification-screen__lock-note">
          You will be able to start delivery after confirming pickup.
        </span>
      </div>
    </div>
  );
}
