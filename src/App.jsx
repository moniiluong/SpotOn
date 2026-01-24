import NavBar from './assets/navBar.jsx'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import User from "./pages/User.jsx"

export default function App() {
  return (
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<User />} />
        </Routes>
      </Router>
  )
}