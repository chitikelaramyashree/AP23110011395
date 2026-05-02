import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import AllNotifications from "./pages/AllNotifications.jsx";
import PriorityNotifications from "./pages/PriorityNotifications.jsx";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <span className="nav-brand">Notifications</span>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            All
          </NavLink>
          <NavLink to="/priority" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Priority
          </NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<AllNotifications />} />
        <Route path="/priority" element={<PriorityNotifications />} />
      </Routes>
    </BrowserRouter>
  );
}
