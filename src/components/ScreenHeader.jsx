import { ArrowLeft, Headphones, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import StatusBar from "./StatusBar";
import "./ScreenHeader.css";

export default function ScreenHeader({
  title,
  showHelp = true,
  closeIcon = false,
  onBack,
  rightSlot,
}) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) onBack();
    else navigate(-1);
  };

  return (
    <div className="screen-header">
      <StatusBar />
      <div className="screen-header__row">
        <button
          className="screen-header__icon-btn"
          onClick={handleBack}
          aria-label={closeIcon ? "Close" : "Go back"}
          type="button"
        >
          {closeIcon ? <X size={24} /> : <ArrowLeft size={24} />}
        </button>
        <h1 className="screen-header__title">{title}</h1>
        {rightSlot ? (
          rightSlot
        ) : showHelp ? (
          <button className="screen-header__help" type="button">
            <Headphones size={18} />
            <span>Help</span>
          </button>
        ) : (
          <span className="screen-header__spacer" />
        )}
      </div>
    </div>
  );
}
