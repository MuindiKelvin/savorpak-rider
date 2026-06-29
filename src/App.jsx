import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppDataProvider } from "./context/AppDataContext";
import "./App.css";

import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import LoadBoardScreen from "./screens/LoadBoardScreen";
import LoadDetailsScreen from "./screens/LoadDetailsScreen";
import LoadAcceptedScreen from "./screens/LoadAcceptedScreen";
import NavigateToPickupScreen from "./screens/NavigateToPickupScreen";
import PickupVerificationScreen from "./screens/PickupVerificationScreen";
import DeliveryInProgressScreen from "./screens/DeliveryInProgressScreen";
import CustomerArrivalScreen from "./screens/CustomerArrivalScreen";
import BottleExchangeScreen from "./screens/BottleExchangeScreen";
import DeliveryCompleteScreen from "./screens/DeliveryCompleteScreen";
import ActiveLoadsScreen from "./screens/ActiveLoadsScreen";
import EarningsScreen from "./screens/EarningsScreen";
import ProfileScreen from "./screens/ProfileScreen";

export default function App() {
  return (
    <AppDataProvider>
      <HashRouter>
        <div className="app-shell">
          <div className="app-viewport">
            <Routes>
              <Route path="/" element={<LoginScreen />} />
              <Route path="/home" element={<HomeScreen />} />
              <Route path="/load-board" element={<LoadBoardScreen />} />
              <Route path="/load/:loadId" element={<LoadDetailsScreen />} />
              <Route path="/load/:loadId/accepted" element={<LoadAcceptedScreen />} />
              <Route path="/delivery/navigate-pickup" element={<NavigateToPickupScreen />} />
              <Route path="/load/:loadId/pickup-verification" element={<PickupVerificationScreen />} />
              <Route path="/delivery/in-progress" element={<DeliveryInProgressScreen />} />
              <Route path="/load/:loadId/customer-arrival" element={<CustomerArrivalScreen />} />
              <Route path="/load/:loadId/bottle-exchange" element={<BottleExchangeScreen />} />
              <Route path="/load/:loadId/complete" element={<DeliveryCompleteScreen />} />
              <Route path="/active-loads" element={<ActiveLoadsScreen />} />
              <Route path="/earnings" element={<EarningsScreen />} />
              <Route path="/profile" element={<ProfileScreen />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </HashRouter>
    </AppDataProvider>
  );
}
