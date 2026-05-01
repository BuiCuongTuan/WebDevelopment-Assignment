import { useState } from "react";
import {
  Search,
  Filter,
  CheckCircle2,
  Circle,
  MailOpen,
  Trash2,
} from "lucide-react";

const mockContacts = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    email: "nguyenvana@gmail.com",
    phone: "0901234567",
    subject: "Hỗ trợ dịch vụ",
    date: "01/05/2026",
    status: "unread",
  },
  {
    id: 2,
    name: "Trần Thị B",
    email: "tranthib@gmail.com",
    phone: "0912345678",
    subject: "Báo giá sản phẩm",
    date: "30/04/2026",
    status: "read",
  },
  {
    id: 3,
    name: "Lê Văn C",
    email: "levanc@gmail.com",
    phone: "0923456789",
    subject: "Khiếu nại",
    date: "29/04/2026",
    status: "replied",
  },
  {
    id: 4,
    name: "Phạm Thị D",
    email: "phamthid@gmail.com",
    phone: "0934567890",
    subject: "Tư vấn giải pháp",
    date: "28/04/2026",
    status: "unread",
  },
  {
    id: 5,
    name: "Hoàng Văn E",
    email: "hoangvane@gmail.com",
    phone: "0945678901",
    subject: "Hợp tác kinh doanh",
    date: "27/04/2026",
    status: "replied",
  },
];

const StatusBadge = ({ status }) => {
  const styles = {
    unread: "bg-red-50 text-red-600 border-red-200",
    read: "bg-blue-50 text-blue-600 border-blue-200",
    replied: "bg-emerald-50 text-emerald-600 border-emerald-200",
  };

  const labels = {
    unread: "Chưa đọc",
    read: "Đã đọc",
    replied: "Đã phản hồi",
  };

  const icons = {
    unread: <Circle size={14} className="fill-red-500" />,
    read: <MailOpen size={14} />,
    replied: <CheckCircle2 size={14} />,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}
    >
      {icons[status]}
      {labels[status]}
    </span>
  );
};

const ContactManagement = () => {
  const [contacts, setContacts] = useState(mockContacts);
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa liên hệ này?")) {
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    setContacts(
      contacts.map((c) => (c.id === id ? { ...c, status: newStatus } : c)),
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Quản lý Liên hệ</h2>
          <p className="text-slate-500">
            Xem và quản lý phản hồi từ khách hàng.
          </p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-colors flex items-center gap-2">
          Xuất dữ liệu
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-96">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Tìm kiếm tên, email, số điện thoại..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-4 py-2 bg-slate-50 border border-slate-200 text-slate-600 font-medium rounded-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
              <Filter size={18} />
              Lọc trạng thái
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm font-semibold uppercase tracking-wider">
                <th className="px-6 py-4">Khách hàng</th>
                <th className="px-6 py-4">Chủ đề</th>
                <th className="px-6 py-4">Ngày gửi</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {contacts.map((contact) => (
                <tr
                  key={contact.id}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-800">
                      {contact.name}
                    </div>
                    <div className="text-slate-500">{contact.email}</div>
                    <div className="text-slate-400 text-xs mt-0.5">
                      {contact.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-700 font-medium">
                    {contact.subject}
                  </td>
                  <td className="px-6 py-4 text-slate-500">{contact.date}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={contact.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {contact.status !== "read" &&
                        contact.status !== "replied" && (
                          <button
                            onClick={() =>
                              handleStatusChange(contact.id, "read")
                            }
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Đánh dấu đã đọc"
                          >
                            <MailOpen size={18} />
                          </button>
                        )}
                      {contact.status !== "replied" && (
                        <button
                          onClick={() =>
                            handleStatusChange(contact.id, "replied")
                          }
                          className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                          title="Đánh dấu đã phản hồi"
                        >
                          <CheckCircle2 size={18} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(contact.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Xóa"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {contacts.length === 0 && (
            <div className="p-12 text-center text-slate-500">
              Không tìm thấy liên hệ nào.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
          <div>
            Hiển thị 1 - {contacts.length} trên tổng số {contacts.length}
          </div>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-slate-200 rounded-md hover:bg-slate-50 disabled:opacity-50">
              Trước
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded-md bg-blue-50 text-blue-600 font-medium">
              1
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded-md hover:bg-slate-50">
              2
            </button>
            <button className="px-3 py-1 border border-slate-200 rounded-md hover:bg-slate-50 disabled:opacity-50">
              Sau
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactManagement;
