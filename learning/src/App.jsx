import { Route, Routes, Outlet, BrowserRouter as Router } from "react-router-dom";
import Assets from "./pages/Assets";
import Bookings from "./pages/Bookings";
import Dashboard from "./pages/Dashboard";
import SellCars from "./pages/SellCars";
import Calender from "./pages/Calender";
import Messages from "./pages/Messages";
import Services from "./pages/Services";
import LayoutMain from "./layout/LayoutMain";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<LayoutMain />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/buycars" element={<Bookings />} />
          <Route path="/sellcars" element={<SellCars />} />
          <Route path="/calender" element={<Calender />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/services" element={<Services />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
