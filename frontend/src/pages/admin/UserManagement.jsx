import { useState } from "react";
import { Search, Lock, Unlock, KeyRound } from "lucide-react";

const INITIAL_USERS = [
  {
    id: 1,
    name: "Quản trị viên",
    email: "admin@company.com",
    role: "admin",
    status: "active",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Nguyễn Văn A",
    email: "nva@gmail.com",
    role: "customer",
    status: "active",
    joinDate: "2023-05-20",
  },
  {
    id: 3,
    name: "Trần Thị B",
    email: "ttb@gmail.com",
    role: "customer",
    status: "locked",
    joinDate: "2023-08-11",
  },
  {
    id: 4,
    name: "Lê Hoàng C",
    email: "lhc@gmail.com",
    role: "customer",
    status: "active",
    joinDate: "2023-11-05",
  },
];

const UserManagement = () => {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [searchTerm, setSearchTerm] = useState("");

  const handleToggleLock = (userId) => {
    setUsers(
      users.map((u) => {
        if (u.id === userId && u.role !== "admin") {
          return { ...u, status: u.status === "active" ? "locked" : "active" };
        }
        return u;
      }),
    );
  };

  const handleResetPassword = (userName) => {
    alert(`Đã gửi email reset mật khẩu tới tài khoản của ${userName}.`);
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Quản lý Người dùng
          </h2>
          <p className="text-slate-500">
            Xem danh sách, phân quyền và quản lý trạng thái tài khoản.
          </p>
        </div>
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
              placeholder="Tìm kiếm người dùng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
            />
          </div>
          <div className="text-sm font-medium text-slate-600 bg-white px-4 py-2 rounded-lg border border-slate-200">
            Tổng cộng: {filteredUsers.length}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm border-b border-slate-100">
                <th className="font-medium p-4">ID</th>
                <th className="font-medium p-4">Người Dùng</th>
                <th className="font-medium p-4">Vai Trò</th>
                <th className="font-medium p-4">Trạng Thái</th>
                <th className="font-medium p-4">Ngày Tham Gia</th>
                <th className="font-medium p-4 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="p-4 font-medium text-slate-500">#{user.id}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-slate-800">
                          {user.name}
                        </div>
                        <div className="text-slate-500 text-xs">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {user.role === "admin" ? "Quản trị viên" : "Khách hàng"}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                        user.status === "active"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {user.status === "active" ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      ) : (
                        <Lock size={10} />
                      )}
                      {user.status === "active" ? "Hoạt động" : "Bị khoá"}
                    </span>
                  </td>
                  <td className="p-4 text-slate-500">{user.joinDate}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {user.role !== "admin" && (
                        <>
                          <button
                            onClick={() => handleToggleLock(user.id)}
                            title={
                              user.status === "active"
                                ? "Khoá tài khoản"
                                : "Mở khoá tài khoản"
                            }
                            className={`p-1.5 rounded-lg transition-colors ${
                              user.status === "active"
                                ? "text-amber-600 hover:bg-amber-50"
                                : "text-emerald-600 hover:bg-emerald-50"
                            }`}
                          >
                            {user.status === "active" ? (
                              <Lock size={16} />
                            ) : (
                              <Unlock size={16} />
                            )}
                          </button>
                          <button
                            onClick={() => handleResetPassword(user.name)}
                            title="Cấp lại mật khẩu"
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <KeyRound size={16} />
                          </button>
                        </>
                      )}
                      <button
                        title="Xem chi tiết"
                        className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                      ></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-500">
                    Không tìm thấy người dùng nào phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
