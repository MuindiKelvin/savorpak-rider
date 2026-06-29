import { useNavigate } from "react-router-dom";
import { User, Phone, FileText, LogOut, ShieldCheck, Bike, ChevronRight } from "lucide-react";
import StatusBar from "../components/StatusBar";
import BottomNav from "../components/BottomNav";
import { useAppData } from "../context/AppDataContext";
import "./ProfileScreen.css";

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { rider } = useAppData();

  const menuItems = [
    { icon: Bike, label: "Vehicle Details" },
    { icon: ShieldCheck, label: "Safety Center" },
    { icon: FileText, label: "Documents & Compliance" },
  ];

  return (
    <div className="app-screen profile-screen">
      <div className="profile-screen__header">
        <StatusBar />
        <div className="profile-screen__title-row">
          <h1>Profile</h1>
        </div>
      </div>

      <div className="app-screen-scroll profile-screen__body">
        <div className="profile-screen__card">
          <div className="profile-screen__avatar">
            <User size={32} />
          </div>
          <strong>{rider.fullName}</strong>
          <span>Rider ID: {rider.id}</span>
          <div className="profile-screen__phone">
            <Phone size={14} /> {rider.phone}
          </div>
        </div>

        <div className="profile-screen__menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button className="profile-screen__menu-item" key={item.label} type="button">
                <Icon size={19} />
                <span>{item.label}</span>
                <ChevronRight size={18} />
              </button>
            );
          })}
        </div>

        <button className="profile-screen__logout" onClick={() => navigate("/")} type="button">
          <LogOut size={18} />
          Log Out
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
