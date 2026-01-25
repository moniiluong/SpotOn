import NavBar from './assets/navBar.jsx'
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import User from "./pages/User.jsx"
import CheckIn from "./pages/CheckIn.jsx"
import Map from "./pages/Map.jsx"

export default function App() {
  return (
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<User />} />
          <Route path="/checkin/:spotId" element={<CheckIn />} />
          <Route path="/map" element={<Map />} />
        </Routes>
      </Router>
  )
}
