import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ExpensesPage from "./pages/ExpensesPage";
import DashBoardPage from "./pages/DashBoardPage";
import ReportsPage from "./pages/ReportsPage";

function App() {
  return (
    <div className="wrapper">
      <Header />
      <div className="content">
        <Routes>
          <Route path="/" element={<ExpensesPage />} />
          <Route path="/dashboard" element={<DashBoardPage />} />
          <Route path="/reports" element={<ReportsPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
