import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import User from "./pages/User.jsx"
import CheckIn from "./pages/CheckIn.jsx"
import Login from "./pages/Login.jsx";


export default function App() {
  return (
      <Router>
        <Routes>
          <Route path="" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/checkin/:spotId" element={<CheckIn />} />
          <Route path="/user" element={<User />} />
        </Routes>
      </Router>
  )
}
