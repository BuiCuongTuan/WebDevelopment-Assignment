import { useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Tag,
  Book,
  Image as ImageIcon,
} from "lucide-react";

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "Sapiens - Lược Sử Loài Người",
    category: "Sách Khoa Học",
    price: 165000,
    stock: 120,
    status: "active",
  },
  {
    id: 2,
    name: "Nhà Giả Kim",
    category: "Tiểu Thuyết",
    price: 55000,
    stock: 45,
    status: "active",
  },
  {
    id: 3,
    name: "Đắc Nhân Tâm",
    category: "Kỹ Năng Sống",
    price: 68000,
    stock: 0,
    status: "out_of_stock",
  },
  {
    id: 4,
    name: "Bút Bi Thiên Long",
    category: "Văn Phòng Phẩm",
    price: 5000,
    stock: 500,
    status: "active",
  },
];

const ProductManagement = () => {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Quản lý Sản phẩm & Dịch vụ
          </h2>
          <p className="text-slate-500">
            Thêm, sửa, xóa các trang thông tin sản phẩm, bảng giá.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={18} />
          Thêm Sản phẩm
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
              placeholder="Tìm kiếm sản phẩm, danh mục..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
          <div className="text-sm font-medium text-slate-600 bg-white px-4 py-2 rounded-lg border border-slate-200">
            Tổng cộng: {filteredProducts.length}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                <th className="font-medium p-4">ID</th>
                <th className="font-medium p-4">Tên Sản phẩm</th>
                <th className="font-medium p-4">Danh mục</th>
                <th className="font-medium p-4">Giá bán</th>
                <th className="font-medium p-4">Tồn kho</th>
                <th className="font-medium p-4">Trạng thái</th>
                <th className="font-medium p-4 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredProducts.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="p-4 font-medium text-slate-500">#{item.id}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-400 flex items-center justify-center shrink-0">
                        <Book size={20} />
                      </div>
                      <span className="font-medium text-slate-800 line-clamp-1">
                        {item.name}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1.5 text-slate-600">
                      <Tag size={14} className="text-slate-400" />
                      {item.category}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-slate-800">
                    {item.price.toLocaleString("vi-VN")} đ
                  </td>
                  <td className="p-4">{item.stock}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        item.status === "active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status === "active" ? "Đang bán" : "Hết hàng"}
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

      {/* Mock Modal for Add/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden animate-in zoom-in-95">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800">
                Thêm Sản phẩm / Dịch vụ
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                &times;
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2">
                  <label className="text-sm font-medium text-slate-700">
                    Tên sản phẩm
                  </label>
                  <input
                    type="text"
                    className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Nhập tên sản phẩm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Giá bán (VNĐ)
                  </label>
                  <input
                    type="number"
                    className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="0"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Danh mục
                  </label>
                  <select className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white">
                    <option>Sách</option>
                    <option>Văn Phòng Phẩm</option>
                    <option>Dịch vụ</option>
                  </select>
                </div>
                <div className="space-y-1.5 col-span-2">
                  <label className="text-sm font-medium text-slate-700">
                    Hình ảnh
                  </label>
                  <div className="w-full h-32 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center text-slate-400 bg-slate-50 cursor-pointer hover:bg-slate-100">
                    <ImageIcon size={24} className="mb-2" />
                    <span className="text-sm">Click để tải ảnh lên</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 rounded-lg transition-colors"
              >
                Lưu Sản phẩm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;
