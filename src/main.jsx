import { StrictMode, useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";
import SideBar from "./components/SideBar.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import Orders from "./Pages/Orders.jsx";
import OrderDetails from "./Pages/OrderDetails.jsx";
import "antd/dist/reset.css";
import InProgressOrders from "./components/InProgressOrders.jsx";
import DeliveredOrders from "./components/InDeliveredOrders.jsx";
import InProgressDetails from "./components/InProgressDetails.jsx";
import InDeliveredDetails from "./components/InDeliveredDetails.jsx";
import Replacement from "./Pages/Replacement.jsx";
import ReturnDetails from "./components/ReturnDetails.jsx";
import Medicines from "./components/Medicines.jsx";
import MedAddMedicines from "./components/MedAddMedicines.jsx";
import AddMedicineModal from "./components/AddMedicineModal.jsx";
import MedicineDetails from "./components/MedicineDetails.jsx";
import Earnings from "./Pages/Earnings.jsx";
import Coupons from "./Pages/Coupons.jsx";
import AddCoupon from "./components/AddCoupon.jsx";
import Notifications from "./Pages/Notifications.jsx";
import EditProfile from "./components/EditProfile.jsx";
import BankDetails from "./components/BankDetails.jsx";
import ChangePassword from "./components/ChangePassword.jsx";
import Contact from "./components/Contact.jsx";
import SignUp from "./Pages/SignUp.jsx";
import VerifyEmail from "./Pages/VerifyEmail.jsx";
import VerifyPhone from "./Pages/VerifyPhone.jsx";
import KycDoc from "./Pages/KycDoc.jsx";
import RegSuccess from "./Pages/RegSuccess.jsx";
import Login from "./Pages/Login.jsx";
import BankDetailsForSettlement from "./Pages/BankDetailsForSettlement.jsx";
import { store, persistor } from "./store/store.js";
import { Provider, useSelector } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { initSocket } from "./socket/index.js";
import Chat from "./Pages/Chat.jsx";
import ChatRoom from "./Pages/ChatRoom.jsx";

// ✅ PrivateRoute wrapper
const PrivateRoute = ({ children }) => {
  const token = useSelector((state) => state?.auth?.token);
  return token ? children : <Navigate to="/login" replace />;
};

function Root() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const token = useSelector((state) => state?.auth?.token);

  useEffect(() => {
    if (token) {
      initSocket(token);
      console.log("🔌 Socket initialized globally");
    }
  }, [token]);

  const location = useLocation();

  // Pages jaha header/sidebar/footer hide karna hai
  const hideLayout = [
    "/login",
    "/signup",
    "/verifyemail",
    "/verifyphone",
    "/regsuccess",
    "/notifications",
    "/kycdoc",
    "/bankdetailsforsettlement",
    "/chat",
  ].some((path) => location.pathname.toLowerCase().startsWith(path));

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      {!hideLayout && (
        <SideBar
          collapsed={collapsed}
          mobileOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col">
        {/* Header */}
        {!hideLayout && (
          <Header
            onMenuClick={() => {
              if (window.innerWidth < 768) {
                setMobileOpen(!mobileOpen);
              } else {
                setCollapsed(!collapsed);
              }
            }}
          />
        )}

        {/* Main content */}
        <div className="flex-1 overflow-auto">
          <Routes>
            {/* Protected routes */}
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/Notifications"
              element={
                <PrivateRoute>
                  <Notifications />
                </PrivateRoute>
              }
            />

            <Route
              path="/chat"
              element={
                <PrivateRoute>
                  <Chat />
                </PrivateRoute>
              }
            >
              <Route
                path=":type/:id"
                element={
                  <PrivateRoute>
                    <ChatRoom />
                  </PrivateRoute>
                }
              />
            </Route>
            <Route
              path="/orders"
              element={
                <PrivateRoute>
                  <Orders />
                </PrivateRoute>
              }
            />
            <Route
              path="/order/:id"
              element={
                <PrivateRoute>
                  <OrderDetails />
                </PrivateRoute>
              }
            />
            <Route
              path="/inprogress-orders"
              element={
                <PrivateRoute>
                  <InProgressOrders />
                </PrivateRoute>
              }
            />
            <Route
              path="/inprogress-details/:id"
              element={
                <PrivateRoute>
                  <InProgressDetails />
                </PrivateRoute>
              }
            />
            <Route
              path="/delivered-orders"
              element={
                <PrivateRoute>
                  <DeliveredOrders />
                </PrivateRoute>
              }
            />
            <Route
              path="/delivered-details/:id"
              element={
                <PrivateRoute>
                  <InDeliveredDetails />
                </PrivateRoute>
              }
            />
            <Route
              path="/replacement"
              element={
                <PrivateRoute>
                  <Replacement />
                </PrivateRoute>
              }
            />
            <Route
              path="/return-details/:id"
              element={
                <PrivateRoute>
                  <ReturnDetails />
                </PrivateRoute>
              }
            />
            <Route
              path="/medicines"
              element={
                <PrivateRoute>
                  <Medicines />
                </PrivateRoute>
              }
            />
            <Route
              path="/medicine-details/:id"
              element={
                <PrivateRoute>
                  <MedicineDetails />
                </PrivateRoute>
              }
            />
            <Route
              path="/medicines-add"
              element={
                <PrivateRoute>
                  <MedAddMedicines />
                </PrivateRoute>
              }
            />

            <Route
              path="/med-add-medicine"
              element={
                <PrivateRoute Route>
                  <MedAddMedicines />
                </PrivateRoute>
              }
            />
            <Route
              path="/med-add-medicine/:id"
              element={
                <PrivateRoute>
                  <MedAddMedicines />
                </PrivateRoute>
              }
            />
            <Route
              path="/earnings"
              element={
                <PrivateRoute>
                  <Earnings />
                </PrivateRoute>
              }
            />
            <Route
              path="/coupons"
              element={
                <PrivateRoute>
                  <Coupons />
                </PrivateRoute>
              }
            />
            <Route
              path="/add-coupon"
              element={
                <PrivateRoute>
                  <AddCoupon />
                </PrivateRoute>
              }
            />
            <Route
              path="/edit-coupon/:id"
              element={
                <PrivateRoute>
                  <AddCoupon />
                </PrivateRoute>
              }
            />
            <Route
              path="/edit-profile"
              element={
                <PrivateRoute>
                  <EditProfile />
                </PrivateRoute>
              }
            />
            <Route
              path="/bank-details"
              element={
                <PrivateRoute>
                  <BankDetails />
                </PrivateRoute>
              }
            />
            <Route
              path="/change-password"
              element={
                <PrivateRoute>
                  <ChangePassword />
                </PrivateRoute>
              }
            />
            <Route
              path="/contact"
              element={
                <PrivateRoute>
                  <Contact />
                </PrivateRoute>
              }
            />

            {/* Public routes */}
            <Route path="/signup" element={<SignUp />} />
            <Route path="/verifyEmail" element={<VerifyEmail />} />
            <Route path="/verifyPhone" element={<VerifyPhone />} />
            <Route path="/kycDoc" element={<KycDoc />} />
            <Route
              path="/BankDetailsForSettlement"
              element={<BankDetailsForSettlement />}
            />
            <Route path="/RegSuccess" element={<RegSuccess />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>

        {/* Footer */}
        {!hideLayout && <Footer />}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <BrowserRouter>
        <Root />
        <ToastContainer position="top-right" autoClose={2500} />
      </BrowserRouter>
    </PersistGate>
  </Provider>
);
