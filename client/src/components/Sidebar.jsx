import {
  ArrowUpDown,
  CreditCard,
  LayoutDashboard,
  MessageSquareDot,
  User,
  Users,
} from "lucide-react";
import React from "react";
import IconCards from "./IconCards";

function Sidebar() {
  const links = [
    {
      section: "general",
      name: "dashboard",
      icon: <LayoutDashboard />,
      value: "Dashboard",
    },
    {
      section: "general",
      name: "customers",
      icon: <Users />,
      value: "Customers",
    },
    {
      section: "general",
      name: "payments",
      icon: <CreditCard />,
      value: "Payments",
    },
    {
      section: "general",
      name: "message",
      icon: <MessageSquareDot />,
      value: "Message",
    },
    {
      section: "tools",
      name: "product",
      icon: <MessageSquareDot />,
      value: "Product",
    },
    {
      section: "tools",
      name: "invoice",
      icon: <MessageSquareDot />,
      value: "Invoice",
    },
    {
      section: "tools",
      name: "analytics",
      icon: <MessageSquareDot />,
      value: "Analytics",
    },
    {
      section: "tools",
      name: "automation",
      icon: <MessageSquareDot />,
      value: "Automation",
    },
    {
      section: "support",
      name: "settings",
      icon: <MessageSquareDot />,
      value: "Settings",
    },
    {
      section: "support",
      name: "security",
      icon: <MessageSquareDot />,
      value: "Security",
    },
    {
      section: "support",
      name: "help",
      icon: <MessageSquareDot />,
      value: "Help",
    },
  ];
  return (
    <div className="w-full bg-slate-50 rounded-3xl p-4 min-h-[calc(100vh-62px)] border border-slate-200 relative ">
      <div className="h-full overflow-y-auto pb-24 space-y-4">
        <p className="text-xs font-semibold text-slate-400 mb-3">GENERAL</p>

        <div className="flex flex-col gap-2 mb-4 border-b border-slate-400 pb-4">
          {links
            .filter((link) => link.section === "general")
            .map((link, index) => (
              <button
                key={link.name}
                className={`w-full rounded-2xl p-2 text-left transition ${
                  index === 0
                    ? "bg-indigo-100 text-indigo-700"
                    : "text-slate-600 hover:bg-indigo-50"
                }`}
              >
                <IconCards value={link.value} icon={link.icon} />
              </button>
            ))}
        </div>
        <p className="text-xs font-semibold text-slate-400 mb-3">TOOLS</p>

        <div className="flex flex-col gap-2 mb-4 border-b border-slate-400 pb-4">
          {links
            .filter((link) => link.section === "tools")
            .map((link, index) => (
              <button
                key={link.name}
                className={`w-full rounded-2xl p-2 text-left transition ${
                  index === 0
                    ? "bg-indigo-100 text-indigo-700"
                    : "text-slate-600 hover:bg-indigo-50"
                }`}
              >
                <IconCards value={link.value} icon={link.icon} />
              </button>
            ))}
        </div>
        <p className="text-xs font-semibold text-slate-400 mb-3">SUPPORT</p>

        <div className="flex flex-col gap-2 pb-20">
          {links
            .filter((link) => link.section === "support")
            .map((link, index) => (
              <button
                key={link.name}
                className={`w-full rounded-2xl p-2 text-left transition ${
                  index === 0
                    ? "bg-indigo-100 text-indigo-700"
                    : "text-slate-600 hover:bg-indigo-50"
                }`}
              >
                <IconCards value={link.value} icon={link.icon} />
              </button>
            ))}
        </div>
      </div>
      <div className="absolute bottom-5 w-full left-0 p-4">
        <div className="relative">
          <div className="flex justify-center bg-blue-100/40 rounded-xl p-2">
            <IconCards name="Team" value="Marketing" icon={<User />} />
          </div>
          <div>
            <ArrowUpDown
              size={12}
              className="absolute right-0 top-[50%] -translate-y-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
