import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar1 from "./component/Navbar1.jsx";
import HomePage from "./pages/HomePage.jsx";
import "./assets/css/style.css";
import Offer_text from "./component/Offer_text.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar1 />
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
      <Offer_text/>
    </BrowserRouter>
  );
}

export default App;