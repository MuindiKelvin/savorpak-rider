import { useEffect, useState } from "react";
import { Signal, SignalLow, Wifi, WifiOff, Battery, BatteryFull, BatteryMedium, BatteryLow, BatteryWarning } from "lucide-react";
import "./StatusBar.css";

function formatTime(date) {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  hours = hours % 12;
  if (hours === 0) hours = 12;
  const paddedMinutes = String(minutes).padStart(2, "0");
  return `${hours}:${paddedMinutes}`;
}

function useClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  return now;
}

function useBatteryStatus() {
  const [battery, setBattery] = useState(null);

  useEffect(() => {
    let batteryManager;
    let isMounted = true;

    const update = () => {
      if (!batteryManager || !isMounted) return;
      setBattery({ level: batteryManager.level, charging: batteryManager.charging });
    };

    if (navigator.getBattery) {
      navigator.getBattery().then((mgr) => {
        if (!isMounted) return;
        batteryManager = mgr;
        update();
        mgr.addEventListener("levelchange", update);
        mgr.addEventListener("chargingchange", update);
      });
    }

    return () => {
      isMounted = false;
      if (batteryManager) {
        batteryManager.removeEventListener("levelchange", update);
        batteryManager.removeEventListener("chargingchange", update);
      }
    };
  }, []);

  return battery;
}

function useOnlineStatus() {
  const [online, setOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return online;
}

function BatteryIcon({ battery }) {
  // Battery Status API isn't available on all browsers (notably iOS Safari).
  // Fall back to a neutral full-battery glyph rather than a fake percentage.
  if (!battery) return <BatteryFull size={20} strokeWidth={2} />;

  const pct = battery.level * 100;
  if (battery.charging) return <Battery size={20} strokeWidth={2} />;
  if (pct <= 15) return <BatteryWarning size={20} strokeWidth={2} />;
  if (pct <= 40) return <BatteryLow size={20} strokeWidth={2} />;
  if (pct <= 75) return <BatteryMedium size={20} strokeWidth={2} />;
  return <BatteryFull size={20} strokeWidth={2} />;
}

export default function StatusBar({ light = false }) {
  const now = useClock();
  const battery = useBatteryStatus();
  const online = useOnlineStatus();

  return (
    <div className={`status-bar ${light ? "status-bar--light" : ""}`}>
      <span className="status-bar__time">{formatTime(now)}</span>
      <div className="status-bar__icons">
        {online ? <Signal size={16} strokeWidth={2.4} /> : <SignalLow size={16} strokeWidth={2.4} />}
        {online ? <Wifi size={16} strokeWidth={2.4} /> : <WifiOff size={16} strokeWidth={2.4} />}
        <BatteryIcon battery={battery} />
      </div>
    </div>
  );
}
