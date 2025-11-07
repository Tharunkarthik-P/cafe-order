import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Order from "./pages/Order";
import Bill from "./pages/Bill";
import CompleteOrder from "./pages/CompleteOrder";
import Done from "./pages/Done";

export default function App(){
  return(
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/order" element={<Order />} />
          <Route path="/bill" element={<Bill />} />
          <Route path="/completeorder" element={<CompleteOrder />} />
          <Route path="/done" element={<Done />} />
        </Routes>
      </Router>
      </>
  );
}