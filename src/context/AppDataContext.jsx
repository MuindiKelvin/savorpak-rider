import { createContext, useContext, useMemo, useState, useCallback } from "react";

const AppDataContext = createContext(null);

const RIDER = {
  name: "John Rider",
  id: "RDR00234",
  fullName: "John Mwangi",
  phone: "0712 345 678",
};

const INITIAL_LOADS = [
  {
    id: "LD1001",
    status: "available",
    postedAgo: "1 hr ago",
    pickup: {
      area: "Nairobi West",
      place: "SAVORPAK Factory",
      address: "Enterprise Road, Nairobi West",
      date: "24 May 2025",
      time: "08:00 AM",
      distanceKm: 18,
      durationMin: 35,
    },
    delivery: {
      area: "Kikuyu",
      place: "Kiambu, Kenya",
      address: "Near Kikuyu Town, Along Southern Bypass",
      date: "24 May 2025",
      time: "Before 12:00 PM",
      distanceKm: 18,
      durationMin: 30,
      county: "Kiambu County",
    },
    refills: 2,
    units: 2,
    liters: 38,
    earnings: 600,
    baseFare: 500,
    bottleIncentive: 100,
    deliverBottles: 2,
    collectBottles: 2,
    loadType: "19L Refill",
    payment: "Cash on Delivery",
    note: "Please ring the bell.",
    customer: {
      name: "John Mwangi",
      phone: "0712 345 678",
      preferredContact: "WhatsApp",
      notes: "Gate 3, Blue House",
    },
    priority: "Scheduled",
  },
  {
    id: "LD1002",
    status: "available",
    postedAgo: "2 hrs ago",
    pickup: {
      area: "Nairobi West",
      place: "SAVORPAK Factory",
      address: "Enterprise Road, Nairobi West",
      date: "24 May 2025",
      time: "09:00 AM",
      distanceKm: 27,
      durationMin: 50,
    },
    delivery: {
      area: "Ruiru",
      place: "Kiambu, Kenya",
      address: "Ruiru Town Centre",
      date: "24 May 2025",
      time: "Before 01:00 PM",
      distanceKm: 27,
      durationMin: 50,
      county: "Kiambu County",
    },
    refills: 2,
    units: 2,
    liters: 38,
    earnings: 900,
    baseFare: 800,
    bottleIncentive: 100,
    deliverBottles: 2,
    collectBottles: 2,
    loadType: "19L Refill",
    payment: "Cash on Delivery",
    note: "Call on arrival.",
    customer: {
      name: "Grace Wanjiru",
      phone: "0722 456 789",
      preferredContact: "Call",
      notes: "Ruiru Town Centre, Shop 12",
    },
    priority: "Urgent",
  },
  {
    id: "LD1003",
    status: "available",
    postedAgo: "3 hrs ago",
    pickup: {
      area: "Nairobi West",
      place: "SAVORPAK Factory",
      address: "Enterprise Road, Nairobi West",
      date: "24 May 2025",
      time: "09:30 AM",
      distanceKm: 31,
      durationMin: 55,
    },
    delivery: {
      area: "Athi River",
      place: "Machakos, Kenya",
      address: "Athi River Town",
      date: "24 May 2025",
      time: "Before 01:30 PM",
      distanceKm: 31,
      durationMin: 55,
      county: "Machakos County",
    },
    refills: 2,
    units: 2,
    liters: 38,
    earnings: 500,
    baseFare: 400,
    bottleIncentive: 100,
    deliverBottles: 2,
    collectBottles: 2,
    loadType: "19L Refill",
    payment: "Cash on Delivery",
    note: "Leave at reception.",
    customer: {
      name: "Peter Otieno",
      phone: "0733 567 890",
      preferredContact: "WhatsApp",
      notes: "Athi River Town, Juja Road",
    },
    priority: "Priority",
  },
  {
    id: "LD1004",
    status: "available",
    postedAgo: "4 hrs ago",
    pickup: {
      area: "Nairobi West",
      place: "SAVORPAK Factory",
      address: "Enterprise Road, Nairobi West",
      date: "24 May 2025",
      time: "10:00 AM",
      distanceKm: 36,
      durationMin: 60,
    },
    delivery: {
      area: "Thika",
      place: "Kiambu, Kenya",
      address: "Thika Town",
      date: "24 May 2025",
      time: "Before 02:00 PM",
      distanceKm: 36,
      durationMin: 60,
      county: "Kiambu County",
    },
    refills: 3,
    units: 3,
    liters: 57,
    earnings: 1100,
    baseFare: 950,
    bottleIncentive: 150,
    deliverBottles: 3,
    collectBottles: 3,
    loadType: "19L Refill",
    payment: "Cash on Delivery",
    note: "Call before arrival.",
    customer: {
      name: "Mary Achieng",
      phone: "0744 678 901",
      preferredContact: "Call",
      notes: "Thika Town, Section 9",
    },
    priority: "Scheduled",
  },
  {
    id: "LD1005",
    status: "available",
    postedAgo: "5 hrs ago",
    pickup: {
      area: "Nairobi West",
      place: "SAVORPAK Factory",
      address: "Enterprise Road, Nairobi West",
      date: "24 May 2025",
      time: "10:30 AM",
      distanceKm: 34,
      durationMin: 55,
    },
    delivery: {
      area: "Joska",
      place: "Machakos, Kenya",
      address: "Joska Town",
      date: "24 May 2025",
      time: "Before 02:30 PM",
      distanceKm: 34,
      durationMin: 55,
      county: "Machakos County",
    },
    refills: 2,
    units: 2,
    liters: 38,
    earnings: 700,
    baseFare: 600,
    bottleIncentive: 100,
    deliverBottles: 2,
    collectBottles: 2,
    loadType: "19L Refill",
    payment: "Cash on Delivery",
    note: "Ring the bell twice.",
    customer: {
      name: "Samuel Kiprop",
      phone: "0755 789 012",
      preferredContact: "WhatsApp",
      notes: "Joska Town, Plot 4",
    },
    priority: "Priority",
  },
];

const EXTRA_AREAS = [
  { area: "Limuru", county: "Kiambu County", place: "Kiambu, Kenya" },
  { area: "Ngong", county: "Kajiado County", place: "Kajiado, Kenya" },
  { area: "Kitengela", county: "Kajiado County", place: "Kajiado, Kenya" },
  { area: "Rongai", county: "Kajiado County", place: "Kajiado, Kenya" },
  { area: "Kiambu Town", county: "Kiambu County", place: "Kiambu, Kenya" },
  { area: "Mlolongo", county: "Machakos County", place: "Machakos, Kenya" },
  { area: "Syokimau", county: "Machakos County", place: "Machakos, Kenya" },
];

const EXTRA_NAMES = [
  "Alice Njeri",
  "Brian Kamau",
  "Catherine Mutua",
  "David Onyango",
  "Esther Wambui",
  "Felix Maina",
  "Grace Nduta",
];

const EXTRA_LOADS = EXTRA_AREAS.map((loc, i) => {
  const n = i + 6; // LD1006 .. LD1012
  const distance = 20 + i * 3;
  const duration = 35 + i * 4;
  const earnings = 550 + i * 75;
  return {
    id: `LD10${String(n).padStart(2, "0")}`,
    status: "available",
    postedAgo: `${n} hrs ago`,
    pickup: {
      area: "Nairobi West",
      place: "SAVORPAK Factory",
      address: "Enterprise Road, Nairobi West",
      date: "24 May 2025",
      time: "11:00 AM",
      distanceKm: distance,
      durationMin: duration,
    },
    delivery: {
      area: loc.area,
      place: loc.place,
      address: `${loc.area} Town Centre`,
      date: "24 May 2025",
      time: "Before 03:00 PM",
      distanceKm: distance,
      durationMin: duration,
      county: loc.county,
    },
    refills: 2,
    units: 2,
    liters: 38,
    earnings,
    baseFare: earnings - 100,
    bottleIncentive: 100,
    deliverBottles: 2,
    collectBottles: 2,
    loadType: "19L Refill",
    payment: "Cash on Delivery",
    note: "Call on arrival.",
    customer: {
      name: EXTRA_NAMES[i],
      phone: "0700 000 0" + (10 + i),
      preferredContact: "WhatsApp",
      notes: `${loc.area} Town Centre`,
    },
    priority: i % 3 === 0 ? "Urgent" : i % 3 === 1 ? "Priority" : "Scheduled",
  };
});

INITIAL_LOADS.push(...EXTRA_LOADS);

export function AppDataProvider({ children }) {
  const [isOnline, setIsOnline] = useState(true);
  const [loads, setLoads] = useState(INITIAL_LOADS);
  const [activeLoadId, setActiveLoadId] = useState(null);
  const [deliveryStage, setDeliveryStage] = useState("accepted");
  const [completedLoads, setCompletedLoads] = useState([]);
  const [bottleCount, setBottleCount] = useState(0);
  const [pin, setPin] = useState("");
  const [lastCompletion, setLastCompletion] = useState(null);

  const acceptLoad = useCallback((loadId) => {
    setLoads((prev) =>
      prev.map((l) => (l.id === loadId ? { ...l, status: "accepted" } : l))
    );
    setActiveLoadId(loadId);
    setDeliveryStage("accepted");
    setPin(String(Math.floor(1000 + Math.random() * 9000)));
  }, []);

  const declineLoad = useCallback((loadId) => {
    setLoads((prev) => prev.filter((l) => l.id !== loadId));
  }, []);

  const advanceStage = useCallback((stage) => {
    setDeliveryStage(stage);
  }, []);

  const completeDelivery = useCallback((loadId, bottlesReceived) => {
    const load = loads.find((l) => l.id === loadId);
    setLoads((prev) =>
      prev.map((l) => (l.id === loadId ? { ...l, status: "delivered" } : l))
    );
    setCompletedLoads((prev) => [...prev, loadId]);
    setLastCompletion({
      load,
      bottlesReceived,
      time: "10:14 AM",
    });
    setActiveLoadId(null);
    setDeliveryStage("accepted");
  }, [loads]);

  const activeLoad = useMemo(
    () => loads.find((l) => l.id === activeLoadId) || null,
    [loads, activeLoadId]
  );

  const availableLoads = useMemo(
    () => loads.filter((l) => l.status === "available"),
    [loads]
  );

  const acceptedLoads = useMemo(
    () => loads.filter((l) => l.status === "accepted"),
    [loads]
  );

  const todaySummary = useMemo(
    () => ({
      available: availableLoads.length,
      accepted: acceptedLoads.length,
      completed: completedLoads.length + 5,
      earnings: 1800 + completedLoads.reduce((sum, id) => {
        const l = INITIAL_LOADS.find((x) => x.id === id);
        return sum + (l ? l.earnings : 0);
      }, 0),
    }),
    [availableLoads, acceptedLoads, completedLoads]
  );

  const value = {
    rider: RIDER,
    isOnline,
    setIsOnline,
    loads,
    availableLoads,
    acceptedLoads,
    activeLoad,
    activeLoadId,
    setActiveLoadId,
    acceptLoad,
    declineLoad,
    deliveryStage,
    advanceStage,
    completeDelivery,
    bottleCount,
    setBottleCount,
    pin,
    todaySummary,
    lastCompletion,
  };

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error("useAppData must be used within AppDataProvider");
  }
  return ctx;
}
