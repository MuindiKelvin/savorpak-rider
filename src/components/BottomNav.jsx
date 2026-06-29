import { Home, ClipboardList, Truck, Wallet, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import "./BottomNav.css";

const TABS = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/load-board", label: "Load Board", icon: ClipboardList },
  { to: "/active-loads", label: "Active", icon: Truck },
  { to: "/earnings", label: "Earnings", icon: Wallet },
  { to: "/profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        return (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              "bottom-nav__item" + (isActive ? " bottom-nav__item--active" : "")
            }
          >
            <Icon size={22} strokeWidth={2.2} />
            <span>{tab.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
