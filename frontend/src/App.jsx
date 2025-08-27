import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import HomePage from "./components/HomePage";
import PrayerTimes from "./components/PrayerTimes";
import QiblaFinder from "./components/QiblaFinder";
import ZakatCalculator from "./components/ZakatCalculator";
import IslamicCalendar from "./components/IslamicCalendar";
import CryptoTracker from "./components/CryptoTracker";
import WeatherTool from "./components/WeatherTool";
import CurrencyExchange from "./components/CurrencyExchange";
import Calculator from "./components/Calculator";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="App min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/prayer-times" element={<PrayerTimes />} />
          <Route path="/qibla" element={<QiblaFinder />} />
          <Route path="/zakat" element={<ZakatCalculator />} />
          <Route path="/calendar" element={<IslamicCalendar />} />
          <Route path="/crypto" element={<CryptoTracker />} />
          <Route path="/weather" element={<WeatherTool />} />
          <Route path="/currency" element={<CurrencyExchange />} />
          <Route path="/calculator" element={<Calculator />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;