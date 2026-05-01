import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Bell,
  User,
  Menu,
  ChevronDown,
  LogOut,
  ChevronRight,
  BookOpen,
  Gamepad2,
  Sparkles,
  GraduationCap,
  Globe,
  ShoppingBag,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const CATEGORIES = [
  {
    name: "Sách Trong Nước",
    icon: <BookOpen size={18} />,
    subcategories: [
      {
        title: "VĂN HỌC",
        items: [
          "Tiểu Thuyết",
          "Truyện Ngắn - Tản Văn",
          "Light Novel",
          "Ngôn Tình",
        ],
      },
      {
        title: "KINH TẾ",
        items: [
          "Nhân Vật - Bài Học Kinh Doanh",
          "Quản Trị - Lãnh Đạo",
          "Marketing - Bán Hàng",
          "Phân Tích Kinh Tế",
        ],
      },
      {
        title: "TÂM LÝ - KỸ NĂNG SỐNG",
        items: [
          "Kỹ Năng Sống",
          "Rèn Luyện Nhân Cách",
          "Tâm Lý",
          "Sách Cho Tuổi Mới Lớn",
        ],
      },
      {
        title: "NUÔI DẠY CON",
        items: [
          "Cẩm Nang Làm Cha Mẹ",
          "Phương Pháp Giáo Dục Trẻ",
          "Phát Triển Trí Tuệ Cho Trẻ",
          "Phát Triển Kỹ Năng Cho Trẻ",
        ],
      },
    ],
  },
  {
    name: "FOREIGN BOOKS",
    icon: <Globe size={18} />,
    subcategories: [
      {
        title: "FICTION",
        items: ["Romance", "Science Fiction", "Mystery", "Fantasy"],
      },
      {
        title: "NON-FICTION",
        items: ["Business", "Self-Help", "Biography", "Science"],
      },
      {
        title: "CHILDREN",
        items: [
          "Picture Books",
          "Early Learning",
          "Young Adult",
          "Activity Books",
        ],
      },
    ],
  },
  {
    name: "VPP - Dụng Cụ Học Sinh",
    icon: <GraduationCap size={18} />,
    subcategories: [
      {
        title: "BÚT - VIẾT",
        items: ["Bút Bi", "Bút Chì", "Bút Gel", "Bút Lông"],
      },
      {
        title: "DỤNG CỤ VĂN PHÒNG",
        items: ["Kéo - Dao Rọc", "Bấm Kim - Ghim", "Keo Dán", "Băng Keo"],
      },
      {
        title: "SẢN PHẨM VỀ GIẤY",
        items: ["Tập - Vở", "Giấy Photo", "Sổ Tay - Notebook", "Giấy Note"],
      },
    ],
  },
  {
    name: "Đồ Chơi",
    icon: <Gamepad2 size={18} />,
    subcategories: [
      {
        title: "ĐỒ CHƠI GIÁO DỤC",
        items: ["Xếp Hình - Lego", "Board Game", "Đồ Chơi STEM", "Đồ Chơi Gỗ"],
      },
      {
        title: "ĐỒ CHƠI GIẢI TRÍ",
        items: ["Mô Hình", "Búp Bê", "Đồ Chơi Xe", "Robot"],
      },
    ],
  },
  {
    name: "Làm Đẹp - Sức Khỏe",
    icon: <Sparkles size={18} />,
    subcategories: [
      {
        title: "CHĂM SÓC DA",
        items: ["Kem Dưỡng", "Sữa Rửa Mặt", "Mặt Nạ", "Tẩy Trang"],
      },
      {
        title: "CHĂM SÓC CƠ THỂ",
        items: ["Sữa Tắm", "Dầu Gội", "Kem Đánh Răng", "Nước Hoa"],
      },
    ],
  },
  {
    name: "Sách Giáo Khoa 2025",
    icon: <GraduationCap size={18} />,
    subcategories: [
      {
        title: "SÁCH GIÁO KHOA",
        items: ["Lớp 1 - 5", "Lớp 6 - 9", "Lớp 10 - 12"],
      },
      {
        title: "SÁCH THAM KHẢO",
        items: ["Luyện Thi THPT Quốc Gia", "Sách Bài Tập", "Đề Thi"],
      },
    ],
  },
  {
    name: "Bách Hóa Online - Lưu Niệm",
    icon: <ShoppingBag size={18} />,
    subcategories: [
      {
        title: "QUÀ TẶNG",
        items: ["Hộp Quà", "Thiệp", "Gấu Bông", "Trang Trí"],
      },
      {
        title: "ĐỜI SỐNG",
        items: ["Ly - Cốc", "Balo - Túi", "Ví - Ống Heo", "Nến Thơm"],
      },
    ],
  },
];

const Header = () => {
  const { user, setIsAuthModalOpen, logout } = useAuth();
  const navigate = useNavigate();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);

  const handleUserClick = () => {
    if (user) {
      if (user.role === "admin") navigate("/admin");
      else navigate("/profile");
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      {/* Top promotional banner */}
      <div className="bg-fahasa text-white text-xs py-1.5 text-center px-4 font-medium tracking-wide">
        ƯU ĐÃI SIÊU TO - GIẢM ĐẾN 50% TẤT CẢ CÁC ĐẦU SÁCH! MUA NGAY!
      </div>

      {/* Main Header Area */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 lg:py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-fahasa text-white rounded-lg flex items-center justify-center font-bold text-2xl">
              F
            </div>
            <span className="text-2xl font-bold text-fahasa hidden md:block tracking-tight">
              FAHASA
            </span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-3xl">
            <div className="relative group flex">
              <input
                type="text"
                placeholder="Tìm kiếm sách, văn phòng phẩm, đồ chơi..."
                className="w-full pl-4 pr-24 py-2.5 bg-slate-100 border-2 border-transparent group-hover:border-slate-200 focus:bg-white focus:border-fahasa rounded-xl outline-none transition-all duration-200"
              />
              <button className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-fahasa text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center">
                <Search size={18} />
              </button>
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-4 md:gap-6 flex-shrink-0 text-slate-600">
            <button className="flex flex-col items-center gap-1 hover:text-fahasa transition-colors relative">
              <Bell size={22} strokeWidth={1.5} />
              <span className="text-[10px] hidden md:block font-medium">
                Thông báo
              </span>
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <button className="flex flex-col items-center gap-1 hover:text-fahasa transition-colors">
              <ShoppingCart size={22} strokeWidth={1.5} />
              <span className="text-[10px] hidden md:block font-medium">
                Giỏ hàng
              </span>
            </button>

            <div className="relative group">
              <button
                onClick={handleUserClick}
                className="flex flex-col items-center gap-1 hover:text-fahasa transition-colors"
              >
                {user ? (
                  <img
                    src={user.avatar}
                    alt="Avatar"
                    className="w-6 h-6 rounded-full"
                  />
                ) : (
                  <User size={22} strokeWidth={1.5} />
                )}
                <span className="text-[10px] hidden md:block font-medium">
                  {user ? user.name : "Tài khoản"}
                </span>
              </button>

              {/* Dropdown for Logged in User */}
              {user && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 hidden group-hover:block">
                  <div className="px-4 py-2 border-b border-slate-100 mb-2">
                    <p className="font-bold text-sm text-slate-800">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                  {user.role === "admin" ? (
                    <Link
                      to="/admin"
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-fahasa"
                    >
                      Vào Trang Quản Trị
                    </Link>
                  ) : (
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-fahasa"
                    >
                      Hồ sơ của tôi
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut size={14} /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Categories Menu Bar */}
      <div className="border-t border-slate-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <ul className="flex items-center gap-8 text-sm font-medium text-slate-700 h-11">
            <li
              className="relative"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button className="flex items-center gap-2 hover:text-fahasa transition-colors py-2">
                <Menu size={18} />
                <span>Danh Mục Sản Phẩm</span>
                <ChevronDown
                  size={14}
                  className={`opacity-50 transition-transform ${isMegaMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {/* === MEGA MENU DROPDOWN === */}
              {isMegaMenuOpen && (
                <div className="absolute top-full left-0 w-[800px] bg-white rounded-b-xl shadow-2xl border border-slate-200 border-t-2 border-t-fahasa flex z-50">
                  {/* Left: Category List */}
                  <div className="w-[240px] border-r border-slate-100 py-3 bg-slate-50/50">
                    {CATEGORIES.map((cat, index) => (
                      <button
                        key={cat.name}
                        onMouseEnter={() => setActiveCategory(index)}
                        className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between gap-2 transition-colors ${
                          activeCategory === index
                            ? "bg-white text-fahasa font-semibold border-r-2 border-fahasa"
                            : "text-slate-700 hover:bg-white hover:text-fahasa"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={
                              activeCategory === index
                                ? "text-fahasa"
                                : "text-slate-400"
                            }
                          >
                            {cat.icon}
                          </span>
                          {cat.name}
                        </span>
                        <ChevronRight size={14} className="opacity-40" />
                      </button>
                    ))}
                  </div>

                  {/* Right: Subcategory Panel */}
                  <div className="flex-1 p-5">
                    <h3 className="text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                      {CATEGORIES[activeCategory].icon}
                      {CATEGORIES[activeCategory].name}
                    </h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                      {CATEGORIES[activeCategory].subcategories.map((sub) => (
                        <div key={sub.title}>
                          <h4 className="text-xs font-bold text-fahasa uppercase tracking-wider mb-2">
                            {sub.title}
                          </h4>
                          <ul className="space-y-1.5">
                            {sub.items.map((item) => (
                              <li key={item}>
                                <a
                                  href="#"
                                  className="text-sm text-slate-600 hover:text-fahasa hover:pl-1 transition-all"
                                >
                                  {item}
                                </a>
                              </li>
                            ))}
                          </ul>
                          <a
                            href="#"
                            className="text-xs text-fahasa font-medium mt-1.5 inline-block hover:underline"
                          >
                            Xem tất cả
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>
            <li>
              <Link to="/" className="hover:text-fahasa transition-colors">
                Sách Quốc Tế
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-fahasa transition-colors">
                Văn Phòng Phẩm
              </Link>
            </li>
            <li>
              <Link to="/" className="text-fahasa flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-fahasa animate-pulse"></span>{" "}
                Flash Sale
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-fahasa transition-colors">
                Mã Giảm Giá
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-fahasa transition-colors font-bold text-slate-800"
              >
                Liên Hệ
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
