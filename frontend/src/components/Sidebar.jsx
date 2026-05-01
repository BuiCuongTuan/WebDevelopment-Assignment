import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Settings,
  Mail,
  ShoppingBag,
  Newspaper,
  MessageSquare,
  Image,
} from "lucide-react";

const navSections = [
  {
    title: "Tổng quan",
    items: [
      {
        name: "Dashboard",
        path: "/admin",
        icon: <LayoutDashboard size={20} />,
      },
    ],
  },
  {
    title: "Quản lý Nội dung",
    items: [
      {
        name: "Sản phẩm & Dịch vụ",
        path: "/admin/products",
        icon: <ShoppingBag size={20} />,
      },
      {
        name: "Tin tức & SEO",
        path: "/admin/news",
        icon: <Newspaper size={20} />,
      },
      {
        name: "Nội dung Trang",
        path: "/admin/content",
        icon: <Image size={20} />,
      },
    ],
  },
  {
    title: "Quản lý Người dùng",
    items: [
      { name: "Thành viên", path: "/admin/users", icon: <Users size={20} /> },
      {
        name: "Bình luận & Đánh giá",
        path: "/admin/comments",
        icon: <MessageSquare size={20} />,
      },
      {
        name: "Liên hệ Khách hàng",
        path: "/admin/contacts",
        icon: <Mail size={20} />,
      },
    ],
  },
  {
    title: "Hệ thống",
    items: [
      {
        name: "Cài đặt",
        path: "/admin/settings",
        icon: <Settings size={20} />,
      },
    ],
  },
];

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-slate-900 text-slate-300 flex flex-col shadow-2xl transition-all duration-300">
      <div className="p-6 flex items-center justify-center border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30">
            F
          </div>
          <span className="text-xl font-bold text-white tracking-wide">
            Fahasa Admin
          </span>
        </div>
      </div>

      <div className="flex-1 py-4 px-4 space-y-5 overflow-y-auto">
        {navSections.map((section) => (
          <div key={section.title}>
            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2 px-3">
              {section.title}
            </div>
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/admin"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                      isActive
                        ? "bg-blue-600/10 text-blue-500"
                        : "hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div
                        className={`${isActive ? "text-blue-500" : "text-slate-400 group-hover:text-blue-400 transition-colors"}`}
                      >
                        {item.icon}
                      </div>
                      <span className="font-medium text-sm">{item.name}</span>
                      {isActive && (
                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700 overflow-hidden">
            <img
              src="https://ui-avatars.com/api/?name=Admin&background=random"
              alt="Admin"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="text-sm font-medium text-white">Administrator</div>
            <div className="text-xs text-slate-500">admin@company.com</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
