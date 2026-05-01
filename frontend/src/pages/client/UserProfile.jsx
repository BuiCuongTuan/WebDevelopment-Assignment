import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { User, Lock, Save, Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("info");
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "0901234567",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [isSaved, setIsSaved] = useState(false);

  if (!user) {
    navigate("/");
    return null;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === "info") {
      updateProfile({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });
    }
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        {/* Sidebar */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-slate-100 p-6 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="relative mb-4 group cursor-pointer">
            <img
              src={user.avatar}
              alt="Avatar"
              className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
            />
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="text-white" size={24} />
            </div>
          </div>
          <h3 className="font-bold text-slate-800 text-lg">{user.name}</h3>
          <p className="text-slate-500 text-sm mb-6">{user.email}</p>

          <div className="w-full space-y-2">
            <button
              onClick={() => setActiveTab("info")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                activeTab === "info"
                  ? "bg-white text-fahasa shadow-sm border border-slate-200/60"
                  : "text-slate-600 hover:bg-slate-200/50"
              }`}
            >
              <User size={18} /> Thông tin cá nhân
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                activeTab === "security"
                  ? "bg-white text-fahasa shadow-sm border border-slate-200/60"
                  : "text-slate-600 hover:bg-slate-200/50"
              }`}
            >
              <Lock size={18} /> Đổi mật khẩu
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 md:p-8">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
            <h2 className="text-xl font-bold text-slate-800">
              {activeTab === "info" ? "Hồ Sơ Của Tôi" : "Đổi Mật Khẩu"}
            </h2>
            {isSaved && (
              <span className="text-emerald-500 text-sm font-medium animate-pulse">
                Lưu thành công!
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} className="max-w-md space-y-5">
            {activeTab === "info" && (
              <div className="animate-in fade-in space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Số điện thoại
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa text-sm bg-slate-100 text-slate-500"
                    readOnly
                  />
                  <p className="text-xs text-slate-400">
                    Không thể thay đổi email đã đăng ký.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="animate-in fade-in space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Mật khẩu hiện tại
                  </label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Mật khẩu mới
                  </label>
                  <input
                    type="password"
                    name="newPassword"
                    value={formData.newPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Xác nhận mật khẩu mới
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa text-sm"
                    required
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="px-6 py-2.5 mt-4 bg-fahasa text-white font-medium rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              <Save size={18} />
              Lưu Thay Đổi
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
