import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Arizalar from "./Components/Arizalar";
import Yetkazilganlar from "./Components/Yetkazilganlar";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import store from "./redux/store";
import BizHaqimizda from "./Components/BizHaqimizda";
import FoydalanuvchilarWrapper from "./Components/Foydalanuvchilar/FoydalanuvchilarWrapper";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home><Arizalar /></Home>} />
          <Route path="/yetkazilganlar" element={<Home><Yetkazilganlar /></Home>} />
          <Route path="/abaout" element={<Home><BizHaqimizda /></Home>} />
          <Route path="/foydalanuvchilar" element={<Home><FoydalanuvchilarWrapper /></Home>} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
