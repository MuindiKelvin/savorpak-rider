import { LocateFixed, Layers } from "lucide-react";
import "./MapView.css";

export default function MapView({ originLabel, destinationLabel, showLayers = false }) {
  return (
    <div className="map-view">
      <svg
        className="map-view__bg"
        viewBox="0 0 400 260"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="400" height="260" fill="#e7ebee" />
        <path d="M0 40 H400" stroke="#d7dee4" strokeWidth="3" />
        <path d="M0 90 H400" stroke="#d7dee4" strokeWidth="2" />
        <path d="M0 150 H400" stroke="#d7dee4" strokeWidth="3" />
        <path d="M0 210 H400" stroke="#d7dee4" strokeWidth="2" />
        <path d="M60 0 V260" stroke="#d7dee4" strokeWidth="2" />
        <path d="M140 0 V260" stroke="#d7dee4" strokeWidth="3" />
        <path d="M260 0 V260" stroke="#d7dee4" strokeWidth="2" />
        <path d="M340 0 V260" stroke="#d7dee4" strokeWidth="2" />
        <path d="M0 200 L400 60" stroke="#f6d978" strokeWidth="5" opacity="0.8" />
        <circle cx="90" cy="60" r="26" fill="#d7ecd2" opacity="0.7" />
        <circle cx="300" cy="190" r="20" fill="#cfe3f5" opacity="0.6" />
        <path
          d="M70 40 C 90 70, 60 110, 110 130 S 220 150, 250 110 S 300 60, 330 50"
          stroke="#0a4f96"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      <div className="map-view__pin map-view__pin--origin">
        <div className="map-view__pin-dot" />
      </div>
      <div className="map-view__pin map-view__pin--destination">
        <div className="map-view__pin-marker">
          <span />
        </div>
      </div>

      {originLabel && (
        <div className="map-view__label map-view__label--origin">{originLabel}</div>
      )}
      {destinationLabel && (
        <div className="map-view__label map-view__label--destination">
          {destinationLabel}
        </div>
      )}

      <div className="map-view__controls">
        <button className="map-view__control" type="button" aria-label="Re-center map">
          <LocateFixed size={16} />
          <span>Re-center</span>
        </button>
        {showLayers && (
          <button className="map-view__control" type="button" aria-label="Map layers">
            <Layers size={16} />
            <span>Layers</span>
          </button>
        )}
      </div>
    </div>
  );
}
