import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import User from "./pages/User.jsx"
import CheckIn from "./pages/CheckIn.jsx"
<<<<<<< HEAD
import Login from "./pages/Login.jsx";
=======
import Map from "./pages/Map.jsx"
>>>>>>> origin/ui-update

export default function App() {
  return (
      <Router>
        <Routes>
          <Route path="" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkin/:spotId" element={<CheckIn />} />
<<<<<<< HEAD
          <Route path="/user" element={<User />} />
=======
          <Route path="/map" element={<Map />} />
>>>>>>> origin/ui-update
        </Routes>
      </Router>
  )
}
