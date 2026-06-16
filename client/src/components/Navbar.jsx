import {
  ArrowLeftToLine,
  ArrowRightToLine,
  Bell,
  Gift,
  PlusCircle,
  Search,
  Zap,
} from "lucide-react";
import React from "react";

function Navbar({ setSidebar, sidebar }) {
  return (
    <div className="w-full  bg-white border-b sticky top-0 z-10000 pt-2">
      <div className="flex gap-3">
        <div className=" bg-slate-50 flex-1 border-r p-3 rounded-xs ">
          <div className="w-full relative">
            <div className="flex">
              <Zap size={30} /> Finance Tracker
            </div>
            <div className="absolute right-2 inset-y-0">
              {!sidebar ? (
                <ArrowLeftToLine
                  size={18}
                  className="translate-y-1 sm:hidden lg:block"
                  onClick={() => setSidebar(!sidebar)}
                />
              ) : (
                <ArrowRightToLine
                  size={18}
                  className="translate-y-1 sm:hidden lg:block"
                  onClick={() => setSidebar(!sidebar)}
                />
              )}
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
        <div className=" flex-1  border-l">
          <div className="flex gap-1 items-center h-full ml-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-400 text-sm font-semibold text-white uppercase tracking-wider">
              TJ
            </div>
            <div className="ml-2 flex flex-col items-center">
              <h3 className="font-bold text-sm text-slate-700 tracking-tight">
                Name
              </h3>
              <p className="font-medium text-[12px] tracking-wide text-slate-400">
                Admin
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
