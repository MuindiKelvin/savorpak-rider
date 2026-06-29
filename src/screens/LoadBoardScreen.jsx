import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Bell, Search, X, Filter, ChevronDown, RefreshCcw, Info, Droplets } from "lucide-react";
import StatusBar from "../components/StatusBar";
import BottomNav from "../components/BottomNav";
import { useAppData } from "../context/AppDataContext";
import "./LoadBoardScreen.css";

export default function LoadBoardScreen() {
  const navigate = useNavigate();
  const { availableLoads } = useAppData();
  const [query, setQuery] = useState("");

  const filtered = availableLoads.filter((l) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      l.id.toLowerCase().includes(q) ||
      l.delivery.area.toLowerCase().includes(q) ||
      l.pickup.area.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app-screen load-board-screen">
      <div className="load-board-screen__header">
        <StatusBar />
        <div className="load-board-screen__top-row">
          <button className="load-board-screen__icon-btn" type="button" aria-label="Menu">
            <Menu size={22} />
          </button>
          <div className="load-board-screen__brand">
            <span className="load-board-screen__brand-savor">SAVOR</span>
            <span className="load-board-screen__brand-pak">PAK</span>
            <div className="load-board-screen__brand-sub">RIDER APP</div>
          </div>
          <button className="load-board-screen__icon-btn" type="button" aria-label="Notifications">
            <Bell size={22} />
            <span className="load-board-screen__bell-badge">3</span>
          </button>
        </div>
      </div>

      <div className="app-screen-scroll load-board-screen__body">
        <div className="load-board-screen__title-row">
          <div>
            <h1 className="load-board-screen__title">Load Board</h1>
            <p className="load-board-screen__subtitle">View and accept available loads</p>
          </div>
          <button className="load-board-screen__filters-btn" type="button">
            <Filter size={15} />
            Filters
          </button>
        </div>

        <div className="load-board-screen__search">
          <Search size={17} className="load-board-screen__search-icon" />
          <input
            placeholder="Search by location or Load ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              className="load-board-screen__search-clear"
              onClick={() => setQuery("")}
              type="button"
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="load-board-screen__filter-row">
          <button className="load-board-screen__filter-chip" type="button">
            All Dates <ChevronDown size={14} />
          </button>
          <button className="load-board-screen__filter-chip" type="button">
            All Areas <ChevronDown size={14} />
          </button>
          <button className="load-board-screen__filter-chip" type="button">
            All Load Types <ChevronDown size={14} />
          </button>
          <button className="load-board-screen__reset" type="button">
            Reset
          </button>
        </div>

        <div className="load-board-screen__count-row">
          <span className="load-board-screen__count">{filtered.length} Loads Available</span>
          <span className="load-board-screen__sort">
            Sort by: <strong>Newest</strong> <ChevronDown size={14} />
          </span>
        </div>

        <div className="load-board-screen__list">
          {filtered.map((load) => (
            <div className="load-card" key={load.id}>
              <div className="load-card__top">
                <div className="load-card__id-col">
                  <span className="load-card__id">{load.id}</span>
                  <span className="load-card__new-badge">New</span>
                  <span className="load-card__time">{load.postedAgo}</span>
                </div>
                <div className="load-card__earn-col">
                  <span className="load-card__earn">KES {load.earnings.toFixed(2)}</span>
                  <span className="load-card__dist">
                    {load.pickup.distanceKm} km · Est. {load.pickup.durationMin} min
                  </span>
                </div>
              </div>

              <div className="load-card__route">
                <div className="load-card__route-col">
                  <span className="load-card__route-label">
                    <span className="load-card__pin load-card__pin--blue" /> Pickup
                  </span>
                  <strong>{load.pickup.area}</strong>
                  <span className="load-card__route-sub">{load.pickup.place}</span>
                  <span className="load-card__route-sub">
                    {load.pickup.date} • {load.pickup.time}
                  </span>
                </div>
                <div className="load-card__route-divider" />
                <div className="load-card__route-col">
                  <span className="load-card__route-label">
                    <span className="load-card__pin load-card__pin--red" /> Delivery
                  </span>
                  <strong>{load.delivery.area}</strong>
                  <span className="load-card__route-sub">{load.delivery.place}</span>
                  <span className="load-card__route-sub">{load.delivery.time}</span>
                </div>
                <button
                  className="load-card__view-btn"
                  onClick={() => navigate(`/load/${load.id}`)}
                  type="button"
                >
                  View
                </button>
              </div>

              <div className="load-card__exchange">
                <Droplets size={16} className="load-card__exchange-icon" />
                <span>
                  <strong>Bottle Exchange</strong>
                  <br />
                  Deliver: {load.deliverBottles} Full Bottles &nbsp;|&nbsp; Collect: {load.collectBottles} Empty
                  Bottles
                </span>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="load-board-screen__empty">
              No loads match your search. Try a different location or Load ID.
            </div>
          )}
        </div>

        <div className="load-board-screen__footer-note">
          <Info size={16} />
          <span>New loads are assigned on first come, first served basis.</span>
          <button className="load-board-screen__refresh" type="button" aria-label="Refresh">
            <RefreshCcw size={16} />
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
