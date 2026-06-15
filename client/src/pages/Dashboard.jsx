import React from "react";
import Sidebar from "../components/Sidebar";
import Analytics from "../components/Analytics";
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100/50">
      <div className="p-6 bg-white/50 max-w-7xl mx-auto shadow-lg rounded-2xl min-h-screen m-6">
        <Navbar />
        <div className="grid grid-cols-[250px_75%] gap-8 ">
          <div className="max-h-175 overflow-auto scrollbar-none">
            <Sidebar />
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl">
            <Analytics />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
