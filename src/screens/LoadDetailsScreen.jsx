import { useNavigate, useParams } from "react-router-dom";
import { Briefcase, Box, Droplet, Banknote, Calendar, Clock, Info } from "lucide-react";
import ScreenHeader from "../components/ScreenHeader";
import { useAppData } from "../context/AppDataContext";
import "./LoadDetailsScreen.css";

export default function LoadDetailsScreen() {
  const navigate = useNavigate();
  const { loadId } = useParams();
  const { loads, acceptLoad, declineLoad } = useAppData();
  const load = loads.find((l) => l.id === loadId);

  if (!load) {
    return (
      <div className="app-screen">
        <ScreenHeader title="Load Details" />
        <div className="load-details-screen__missing">
          <p>This load is no longer available.</p>
          <button onClick={() => navigate("/load-board")} type="button">
            Back to Load Board
          </button>
        </div>
      </div>
    );
  }

  const handleAccept = () => {
    acceptLoad(load.id);
    navigate(`/load/${load.id}/accepted`);
  };

  const handleDecline = () => {
    declineLoad(load.id);
    navigate("/load-board");
  };

  return (
    <div className="app-screen load-details-screen">
      <ScreenHeader title="Load Details" showHelp={false} />

      <div className="app-screen-scroll load-details-screen__body">
        <div className="load-details-screen__top-row">
          <span className="load-details-screen__id">{load.id}</span>
          <span className="load-details-screen__status">Available</span>
          <span className="load-details-screen__posted">{load.postedAgo}</span>
        </div>

        <div className="load-details-screen__quickstats">
          <div className="load-details-screen__quickstat">
            <Briefcase size={20} className="load-details-screen__qicon" />
            <strong>{load.refills} Refills</strong>
            <span>(19L Each)</span>
          </div>
          <div className="load-details-screen__quickstat">
            <Box size={20} className="load-details-screen__qicon" />
            <strong>{load.units} Units</strong>
            <span>Total</span>
          </div>
          <div className="load-details-screen__quickstat">
            <Droplet size={20} className="load-details-screen__qicon" />
            <strong>{load.liters} L</strong>
            <span>Total</span>
          </div>
          <div className="load-details-screen__quickstat">
            <Banknote size={20} className="load-details-screen__qicon load-details-screen__qicon--green" />
            <strong className="load-details-screen__quickstat-money">
              KES {load.earnings.toFixed(2)}
            </strong>
            <span>Potential Earnings</span>
          </div>
        </div>

        <h2 className="load-details-screen__h2">BOTTLE EXCHANGE SUMMARY</h2>
        <div className="load-details-screen__exchange-box">
          <div className="load-details-screen__exchange-col">
            <div className="load-details-screen__exchange-icon load-details-screen__exchange-icon--deliver">
              <Droplet size={18} />
            </div>
            <span className="load-details-screen__exchange-label">Deliver</span>
            <strong>{load.deliverBottles} Full Bottles</strong>
            <span className="load-details-screen__exchange-sub">19L Each</span>
          </div>
          <div className="load-details-screen__exchange-col">
            <div className="load-details-screen__exchange-icon load-details-screen__exchange-icon--collect">
              <Droplet size={18} />
            </div>
            <span className="load-details-screen__exchange-label">Collect</span>
            <strong>{load.collectBottles} Empty Bottles</strong>
            <span className="load-details-screen__exchange-sub">From Customer</span>
          </div>
        </div>

        <h2 className="load-details-screen__h2 load-details-screen__h2--pickup">PICKUP DETAILS</h2>
        <div className="load-details-screen__location-row">
          <span className="load-details-screen__pin load-details-screen__pin--blue" />
          <div className="load-details-screen__location-text">
            <strong>{load.pickup.area}</strong>
            <span>{load.pickup.place}</span>
            <span>{load.pickup.address}</span>
          </div>
          <div className="load-details-screen__location-date">
            <span>
              <Calendar size={13} /> {load.pickup.date}
            </span>
            <span>
              <Clock size={13} /> {load.pickup.time}
            </span>
          </div>
        </div>
        <div className="load-details-screen__metrics-row">
          <div>
            <span>Distance</span>
            <strong>{load.pickup.distanceKm} km</strong>
          </div>
          <div>
            <span>Est. Duration</span>
            <strong>{load.pickup.durationMin} min</strong>
          </div>
        </div>

        <h2 className="load-details-screen__h2 load-details-screen__h2--delivery">DELIVERY DETAILS</h2>
        <div className="load-details-screen__location-row">
          <span className="load-details-screen__pin load-details-screen__pin--red" />
          <div className="load-details-screen__location-text">
            <strong>{load.delivery.area}</strong>
            <span>{load.delivery.place}</span>
            <span>{load.delivery.address}</span>
          </div>
          <div className="load-details-screen__location-date load-details-screen__location-date--red">
            <span>
              <Calendar size={13} /> {load.delivery.date}
            </span>
            <span>
              <Clock size={13} /> {load.delivery.time}
            </span>
          </div>
        </div>
        <div className="load-details-screen__metrics-row load-details-screen__metrics-row--red">
          <div>
            <span>Distance</span>
            <strong>{load.delivery.distanceKm} km</strong>
          </div>
          <div>
            <span>Est. Duration</span>
            <strong>{load.delivery.durationMin} min</strong>
          </div>
        </div>

        <h2 className="load-details-screen__h2">ORDER SUMMARY</h2>
        <div className="load-details-screen__summary-grid">
          <div>
            <span>Load Type</span>
            <strong>{load.loadType}</strong>
          </div>
          <div>
            <span>Total Units</span>
            <strong>
              {load.units} Bottles ({load.liters} Liters)
            </strong>
          </div>
          <div>
            <span>Payment Type</span>
            <strong>{load.payment}</strong>
          </div>
          <div>
            <span>Customer Note</span>
            <strong className="load-details-screen__note">{load.note}</strong>
          </div>
        </div>

        <h2 className="load-details-screen__h2">EARNINGS BREAKDOWN</h2>
        <div className="load-details-screen__earnings-box">
          <div className="load-details-screen__earnings-row">
            <span>Base Fare</span>
            <span>KES {load.baseFare.toFixed(2)}</span>
          </div>
          <div className="load-details-screen__earnings-row">
            <span>Bottle Exchange Incentive</span>
            <span>KES {load.bottleIncentive.toFixed(2)}</span>
          </div>
          <div className="load-details-screen__earnings-row load-details-screen__earnings-row--total">
            <strong>Total Earnings</strong>
            <strong>KES {load.earnings.toFixed(2)}</strong>
          </div>
        </div>

        <div className="load-details-screen__info-note">
          <Info size={16} />
          <span>You will collect {load.collectBottles} empty bottles from the customer during delivery.</span>
        </div>
      </div>

      <div className="load-details-screen__actions">
        <button className="load-details-screen__decline" onClick={handleDecline} type="button">
          Decline Load
        </button>
        <button className="load-details-screen__accept" onClick={handleAccept} type="button">
          Accept Load
        </button>
      </div>
    </div>
  );
}
