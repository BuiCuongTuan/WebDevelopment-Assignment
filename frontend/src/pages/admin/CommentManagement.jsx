import { useState } from "react";
import { Search, Eye, EyeOff, Trash2, Star, MessageSquare } from "lucide-react";

const INITIAL_COMMENTS = [
  {
    id: 1,
    user: "Nguyễn Văn A",
    product: "Sapiens - Lược Sử Loài Người",
    rating: 5,
    content: "Sách rất hay, nội dung sâu sắc và dễ hiểu. Rất đáng để đọc!",
    status: "approved",
    date: "2026-04-28",
  },
  {
    id: 2,
    user: "Trần Thị B",
    product: "Nhà Giả Kim",
    rating: 4,
    content: "Cuốn sách truyền cảm hứng, tuy nhiên phần cuối hơi dài dòng.",
    status: "approved",
    date: "2026-04-25",
  },
  {
    id: 3,
    user: "Lê Hoàng C",
    product: "Đắc Nhân Tâm",
    rating: 2,
    content: "Giao hàng chậm, sách bị nhăn bìa.",
    status: "pending",
    date: "2026-04-30",
  },
  {
    id: 4,
    user: "Phạm Minh D",
    product: "Bút Bi Thiên Long",
    rating: 5,
    content: "Giá rẻ mà viết rất tốt, sẽ mua thêm!",
    status: "hidden",
    date: "2026-04-22",
  },
  {
    id: 5,
    user: "Hoàng Thị E",
    product: "Sapiens - Lược Sử Loài Người",
    rating: 1,
    content: "Spam comment test...",
    status: "pending",
    date: "2026-05-01",
  },
];

const StarRating = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={14}
        className={
          i <= rating ? "fill-amber-400 text-amber-400" : "text-slate-200"
        }
      />
    ))}
  </div>
);

const CommentManagement = () => {
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const handleApprove = (id) => {
    setComments(
      comments.map((c) => (c.id === id ? { ...c, status: "approved" } : c)),
    );
  };

  const handleHide = (id) => {
    setComments(
      comments.map((c) => (c.id === id ? { ...c, status: "hidden" } : c)),
    );
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bình luận này?")) {
      setComments(comments.filter((c) => c.id !== id));
    }
  };

  const filteredComments = comments.filter((c) => {
    const matchSearch =
      c.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === "all" || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusCounts = {
    all: comments.length,
    pending: comments.filter((c) => c.status === "pending").length,
    approved: comments.filter((c) => c.status === "approved").length,
    hidden: comments.filter((c) => c.status === "hidden").length,
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Quản lý Bình luận & Đánh giá
        </h2>
        <p className="text-slate-500">
          Duyệt, ẩn hoặc xóa các bình luận từ khách hàng.
        </p>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: "all", label: "Tất cả" },
          { key: "pending", label: "Chờ duyệt" },
          { key: "approved", label: "Đã duyệt" },
          { key: "hidden", label: "Đã ẩn" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilterStatus(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filterStatus === tab.key
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {tab.label} ({statusCounts[tab.key]})
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Search */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/50">
          <div className="relative w-full max-w-sm">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Tìm theo người dùng, sản phẩm, nội dung..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
        </div>

        {/* Comment List */}
        <div className="divide-y divide-slate-100">
          {filteredComments.map((comment) => (
            <div
              key={comment.id}
              className="p-5 hover:bg-slate-50/50 transition-colors group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0 text-sm">
                    {comment.user.charAt(0)}
                  </div>
                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-semibold text-slate-800 text-sm">
                        {comment.user}
                      </span>
                      <span className="text-xs text-slate-400">•</span>
                      <span className="text-xs text-slate-400">
                        {comment.date}
                      </span>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${
                          comment.status === "approved"
                            ? "bg-emerald-100 text-emerald-700"
                            : comment.status === "pending"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {comment.status === "approved"
                          ? "Đã duyệt"
                          : comment.status === "pending"
                            ? "Chờ duyệt"
                            : "Đã ẩn"}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mb-1.5 flex items-center gap-1.5">
                      <MessageSquare size={12} />
                      Sản phẩm:{" "}
                      <span className="font-medium text-slate-700">
                        {comment.product}
                      </span>
                    </div>
                    <StarRating rating={comment.rating} />
                    <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                  {comment.status !== "approved" && (
                    <button
                      onClick={() => handleApprove(comment.id)}
                      title="Duyệt (Hiển thị)"
                      className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    >
                      <Eye size={16} />
                    </button>
                  )}
                  {comment.status !== "hidden" && (
                    <button
                      onClick={() => handleHide(comment.id)}
                      title="Ẩn bình luận"
                      className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                    >
                      <EyeOff size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(comment.id)}
                    title="Xóa bình luận"
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredComments.length === 0 && (
            <div className="p-12 text-center text-slate-400">
              <MessageSquare size={40} className="mx-auto mb-3 opacity-50" />
              <p className="font-medium">Không có bình luận nào phù hợp.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommentManagement;
