import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Zap, Gift, BookOpen } from "lucide-react";
import ProductCard from "../../components/client/ProductCard";

// Mock Data
const MOCK_BOOKS = [
  {
    id: 1,
    title: "Đắc Nhân Tâm (Khổ Lớn)",
    price: 68000,
    originalPrice: 86000,
    discount: 21,
    rating: 4.8,
    reviews: 1250,
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Nhà Giả Kim (Tái Bản 2020)",
    price: 55000,
    originalPrice: 79000,
    discount: 30,
    rating: 4.9,
    reviews: 3420,
    image:
      "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Muôn Kiếp Nhân Sinh - Tập 1",
    price: 118000,
    originalPrice: 168000,
    discount: 30,
    rating: 4.7,
    reviews: 890,
    image:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Cây Cam Ngọt Của Tôi",
    price: 75000,
    originalPrice: 108000,
    discount: 31,
    rating: 4.9,
    reviews: 2100,
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Tâm Lý Học Tội Phạm",
    price: 95000,
    originalPrice: 135000,
    discount: 30,
    rating: 4.6,
    reviews: 450,
    image:
      "https://images.unsplash.com/photo-1587876931567-564ce588bfbd?q=80&w=300&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Sapiens - Lược Sử Loài Người",
    price: 165000,
    originalPrice: 235000,
    discount: 30,
    rating: 4.9,
    reviews: 5600,
    image:
      "https://images.unsplash.com/photo-1614165936126-22485f58c42c?q=80&w=300&auto=format&fit=crop",
  },
];

const QUICK_LINKS = [
  {
    name: "Flash Sale",
    icon: <Zap size={24} className="text-orange-500" />,
    color: "bg-orange-100",
  },
  {
    name: "Mã Giảm Giá",
    icon: <Gift size={24} className="text-pink-500" />,
    color: "bg-pink-100",
  },
  {
    name: "Sách Mới",
    icon: <BookOpen size={24} className="text-blue-500" />,
    color: "bg-blue-100",
  },
  { name: "Sách Bán Chạy", icon: <TrendingUpIcon />, color: "bg-emerald-100" },
  { name: "Văn Phòng Phẩm", icon: <PenIcon />, color: "bg-purple-100" },
  { name: "Đồ Chơi", icon: <ToyIcon />, color: "bg-yellow-100" },
];

// Helper Icons
function TrendingUpIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-emerald-500"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );
}
function PenIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-purple-500"
    >
      <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
      <path d="M2 2l7.586 7.586"></path>
      <circle cx="11" cy="11" r="2"></circle>
    </svg>
  );
}
function ToyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-yellow-500"
    >
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="4"></circle>
      <line x1="21.17" y1="8" x2="12" y2="8"></line>
      <line x1="3.95" y1="6.06" x2="8.54" y2="14"></line>
      <line x1="10.88" y1="21.94" x2="15.46" y2="14"></line>
    </svg>
  );
}

const Home = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  // Mock countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      {/* Top Banner / Carousel Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Slider */}
        <div className="lg:col-span-2 relative h-48 md:h-[350px] rounded-2xl overflow-hidden group">
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop"
            alt="Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex flex-col justify-center p-8 md:p-12 text-white">
            <span className="bg-fahasa text-white text-xs font-bold px-2 py-1 rounded w-fit mb-4">
              ƯU ĐÃI SIÊU TO
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 max-w-md">
              Lễ Hội Đọc Sách 2026
            </h2>
            <p className="text-white/80 mb-6 hidden md:block max-w-md">
              Giảm đến 50% tất cả các đầu sách bán chạy nhất. Miễn phí vận
              chuyển toàn quốc.
            </p>
            <button className="bg-white text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm w-fit hover:bg-slate-100 transition-colors">
              Khám Phá Ngay
            </button>
          </div>
          {/* Slider Controls */}
          <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/50">
            <ChevronLeft size={24} />
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/50">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Side Banners */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 hidden md:grid">
          <div className="h-full lg:h-[167px] rounded-2xl overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop"
              alt="Banner 2"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-4 text-white hover:bg-black/40 transition-colors">
              <h3 className="font-bold text-lg">Sách Giảm Giá Sâu</h3>
            </div>
          </div>
          <div className="h-full lg:h-[167px] rounded-2xl overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop"
              alt="Banner 3"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-4 text-white hover:bg-black/40 transition-colors">
              <h3 className="font-bold text-lg">Văn Phòng Phẩm Mới</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {QUICK_LINKS.map((link, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center gap-3 cursor-pointer group"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${link.color} flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-300`}
              >
                {link.icon}
              </div>
              <span className="text-xs font-medium text-slate-700 text-center">
                {link.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Flash Sale Section */}
      <div className="bg-[#fcd5d7] rounded-2xl p-6 shadow-sm border border-red-100 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/3"></div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Zap className="text-fahasa fill-fahasa" size={28} />
              <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight italic">
                Flash Sale
              </h2>
            </div>

            {/* Timer */}
            <div className="flex items-center gap-1.5 ml-2">
              <div className="bg-slate-800 text-white font-bold w-8 h-8 rounded-md flex items-center justify-center text-sm">
                {String(timeLeft.hours).padStart(2, "0")}
              </div>
              <span className="text-slate-800 font-bold">:</span>
              <div className="bg-slate-800 text-white font-bold w-8 h-8 rounded-md flex items-center justify-center text-sm">
                {String(timeLeft.minutes).padStart(2, "0")}
              </div>
              <span className="text-slate-800 font-bold">:</span>
              <div className="bg-fahasa text-white font-bold w-8 h-8 rounded-md flex items-center justify-center text-sm">
                {String(timeLeft.seconds).padStart(2, "0")}
              </div>
            </div>
          </div>

          <button className="text-fahasa font-medium text-sm flex items-center hover:underline">
            Xem tất cả <ChevronRight size={16} />
          </button>
        </div>

        {/* Horizontal scrollable book list */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x hide-scrollbar relative z-10">
          {MOCK_BOOKS.map((book) => (
            <div
              key={book.id}
              className="min-w-[160px] md:min-w-[200px] snap-start"
            >
              <ProductCard book={book} />
            </div>
          ))}
        </div>
      </div>

      {/* Main Categories Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Banners (like Fahasa) */}
        <div className="hidden lg:block space-y-4">
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <img
              src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=400&auto=format&fit=crop"
              alt="Promo"
              className="w-full h-auto"
            />
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-3 uppercase text-sm border-b border-slate-100 pb-2">
              Danh mục Nổi bật
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="hover:text-fahasa cursor-pointer transition-colors flex items-center justify-between group">
                Văn Học{" "}
                <ChevronRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </li>
              <li className="hover:text-fahasa cursor-pointer transition-colors flex items-center justify-between group">
                Kinh Tế{" "}
                <ChevronRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </li>
              <li className="hover:text-fahasa cursor-pointer transition-colors flex items-center justify-between group">
                Tâm Lý - Kỹ Năng Sống{" "}
                <ChevronRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </li>
              <li className="hover:text-fahasa cursor-pointer transition-colors flex items-center justify-between group">
                Tiểu Thuyết{" "}
                <ChevronRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </li>
              <li className="hover:text-fahasa cursor-pointer transition-colors flex items-center justify-between group">
                Sách Thiếu Nhi{" "}
                <ChevronRight
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </li>
            </ul>
          </div>
        </div>

        {/* Best Sellers Section */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-800 uppercase flex items-center gap-2">
              <span className="w-1.5 h-6 bg-fahasa rounded-full inline-block"></span>
              Sách Bán Chạy
            </h2>
            <button className="text-fahasa font-medium text-sm flex items-center hover:underline">
              Xem thêm
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {MOCK_BOOKS.map((book) => (
              <ProductCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
