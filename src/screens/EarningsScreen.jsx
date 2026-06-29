import { Wallet, TrendingUp, Calendar, ChevronRight } from "lucide-react";
import StatusBar from "../components/StatusBar";
import BottomNav from "../components/BottomNav";
import { useAppData } from "../context/AppDataContext";
import "./EarningsScreen.css";

export default function EarningsScreen() {
  const { todaySummary } = useAppData();

  const history = [
    { label: "Today", amount: todaySummary.earnings, loads: todaySummary.completed },
    { label: "Yesterday", amount: 2400, loads: 7 },
    { label: "This Week", amount: 11800, loads: 28 },
    { label: "This Month", amount: 46200, loads: 112 },
  ];

  return (
    <div className="app-screen earnings-screen">
      <div className="earnings-screen__header">
        <StatusBar />
        <div className="earnings-screen__title-row">
          <h1>Earnings</h1>
        </div>
      </div>

      <div className="app-screen-scroll earnings-screen__body">
        <div className="earnings-screen__hero-card">
          <span>Total Earnings Today</span>
          <strong>KES {todaySummary.earnings.toLocaleString()}</strong>
          <div className="earnings-screen__hero-stat">
            <TrendingUp size={14} />
            From {todaySummary.completed} completed loads
          </div>
        </div>

        <h2 className="earnings-screen__h2">EARNINGS HISTORY</h2>
        <div className="earnings-screen__list">
          {history.map((row) => (
            <div className="earnings-screen__row" key={row.label}>
              <div className="earnings-screen__row-icon">
                <Calendar size={18} />
              </div>
              <div className="earnings-screen__row-text">
                <strong>{row.label}</strong>
                <span>{row.loads} loads completed</span>
              </div>
              <div className="earnings-screen__row-amount">
                <strong>KES {row.amount.toLocaleString()}</strong>
                <ChevronRight size={16} />
              </div>
            </div>
          ))}
        </div>

        <div className="earnings-screen__payout-card">
          <div className="earnings-screen__payout-icon">
            <Wallet size={20} />
          </div>
          <div>
            <strong>Next Payout</strong>
            <p>Earnings are settled every Friday to your registered M-Pesa number.</p>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
