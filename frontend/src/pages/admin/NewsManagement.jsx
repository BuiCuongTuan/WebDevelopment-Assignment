import { useState } from "react";
import { Search, Plus, Edit, Trash2, FileText, Globe } from "lucide-react";

const INITIAL_NEWS = [
  {
    id: 1,
    title: "Fahasa chính thức ra mắt ứng dụng đọc sách mới",
    views: 1250,
    status: "published",
    date: "2026-04-20",
  },
  {
    id: 2,
    title: "Top 10 cuốn sách bán chạy nhất Quý 1/2026",
    views: 3400,
    status: "published",
    date: "2026-04-15",
  },
  {
    id: 3,
    title: "Chương trình khuyến mãi: Mùa Tựu Trường",
    views: 0,
    status: "draft",
    date: "2026-05-01",
  },
];

const NewsManagement = () => {
  const [news, setNews] = useState(INITIAL_NEWS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này?")) {
      setNews(news.filter((n) => n.id !== id));
    }
  };

  const filteredNews = news.filter((n) =>
    n.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Quản lý Tin tức & SEO
          </h2>
          <p className="text-slate-500">
            Thêm, sửa, xóa bài viết và quản lý từ khóa, mô tả SEO.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={18} />
          Viết Bài mới
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="relative w-full max-w-sm">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
          <div className="text-sm font-medium text-slate-600 bg-white px-4 py-2 rounded-lg border border-slate-200">
            Tổng cộng: {filteredNews.length}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                <th className="font-medium p-4">ID</th>
                <th className="font-medium p-4">Tiêu đề bài viết</th>
                <th className="font-medium p-4">Lượt xem</th>
                <th className="font-medium p-4">Ngày đăng</th>
                <th className="font-medium p-4">Trạng thái</th>
                <th className="font-medium p-4 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredNews.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="p-4 font-medium text-slate-500">#{item.id}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0">
                        <FileText size={20} />
                      </div>
                      <span className="font-medium text-slate-800 line-clamp-1">
                        {item.title}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">{item.views.toLocaleString("vi-VN")}</td>
                  <td className="p-4 text-slate-500">{item.date}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        item.status === "published"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.status === "published" ? "Đã xuất bản" : "Bản nháp"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mock Modal for Add/Edit SEO News */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95 max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50 shrink-0">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Globe className="text-blue-500" size={20} /> Bài Viết Mới & Tối
                Ưu SEO
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                &times;
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto flex-1">
              <div className="space-y-4">
                <h4 className="font-semibold text-slate-800 border-b pb-2">
                  1. Nội dung Bài viết
                </h4>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Tiêu đề (Title)
                  </label>
                  <input
                    type="text"
                    className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Nhập tiêu đề bài viết"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Nội dung (Content)
                  </label>
                  <textarea
                    rows="4"
                    className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-y"
                    placeholder="Nhập nội dung bài viết..."
                  ></textarea>
                </div>
              </div>

              <div className="space-y-4 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                <h4 className="font-semibold text-blue-800 border-b border-blue-100 pb-2">
                  2. Cấu hình SEO (Tối ưu Công cụ Tìm kiếm)
                </h4>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Từ khóa (Meta Keywords)
                  </label>
                  <input
                    type="text"
                    className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Ví dụ: sách hay, fahasa, khuyến mãi..."
                  />
                  <p className="text-xs text-slate-500">
                    Các từ khóa cách nhau bởi dấu phẩy (,).
                  </p>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Mô tả ngắn (Meta Description)
                  </label>
                  <textarea
                    rows="2"
                    className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
                    placeholder="Đoạn mô tả ngắn gọn về bài viết để hiển thị trên Google..."
                  ></textarea>
                  <p className="text-xs text-slate-500">
                    Nên dài từ 150 - 160 ký tự.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 shrink-0">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors"
              >
                Lưu Nháp
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 rounded-lg transition-colors"
              >
                Xuất Bản
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsManagement;
