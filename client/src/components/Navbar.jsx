import {
  ArrowLeftToLine,
  Bell,
  Gift,
  PlusCircle,
  Search,
  Zap,
} from "lucide-react";
import React from "react";

function Navbar() {
  return (
    <div className="w-full  bg-white border-b sticky top-0 z-10000">
      <div className="flex gap-3">
        <div className=" bg-slate-50 flex-1 border-r p-3 rounded-xs ">
          <div className="w-full relative">
            <div className="flex">
              <Zap size={30} /> Finance Tracker
            </div>
            <div className="absolute right-2 inset-y-0">
              <ArrowLeftToLine size={18} className="translate-y-1" />
            </div>
          </div>
        </div>
        <div className="bg-slate-50 flex-3 rounded-2xl mb-2">
          <div className="flex justify-between">
            <div className="relative w-[60%]">
              <input
                type="text"
                className="pl-6 py-4 outline-none border border-slate-400 w-full rounded-2xl focus:border-indigo-300 focus:text-indigo-400"
                placeholder="Search..."
              />
              <Search
                className="absolute inset-y-0 translate-y-5 left-0 translate-x-1"
                strokeWidth={1}
                size={18}
              />
            </div>
            <div className="flex items-center justify-center gap-4">
              <Gift size={18} strokeWidth={1} />
              <Bell size={18} strokeWidth={1} />
              <PlusCircle size={18} strokeWidth={1} />
            </div>
          </div>
        </div>
        <div className="bg-amber-200 flex-1">The one</div>
      </div>
    </div>
  );
}

export default Navbar;
