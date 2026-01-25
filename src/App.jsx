import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./assets/navBar.jsx";
import Home from "./pages/Home.jsx";
import User from "./pages/User.jsx"
import CheckIn from "./pages/CheckIn.jsx"
import Login from "./pages/Login.jsx";

function AppContent() {
  const location = useLocation();
  const hideNavBar = location.pathname === "/user";

  return (
    <>
      {!hideNavBar && <NavBar />}
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkin/:spotId" element={<CheckIn />} />
        <Route path="/user" element={<User />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}
