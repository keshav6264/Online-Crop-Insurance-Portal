/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { PremiumCalculator } from "./components/PremiumCalculator";
import { ApplicationForm } from "./components/ApplicationForm";
import { Dashboard } from "./components/Dashboard";
import { Navbar } from "./components/Core";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen font-sans selection:bg-emerald-100 selection:text-emerald-900">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/calculator" element={
            <div className="pt-20 min-h-screen bg-white">
              <Navbar />
              <PremiumCalculator />
            </div>
          } />
          <Route path="/apply" element={
            <div className="pt-20 min-h-screen bg-gray-50">
              <Navbar />
              <ApplicationForm />
            </div>
          } />
          <Route path="/dashboard" element={
            <div className="">
              <Navbar />
              <Dashboard />
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}
