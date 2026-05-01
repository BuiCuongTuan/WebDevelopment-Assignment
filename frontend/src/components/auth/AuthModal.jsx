import { useState } from "react";
import { X, Mail, Lock, User as UserIcon } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AuthModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, login, register } = useAuth();
  const [isLoginView, setIsLoginView] = useState(true);

  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoginView) {
      login(email, password);
    } else {
      register(name, email, password);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl relative overflow-hidden flex flex-col scale-100 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-fahasa p-6 text-center relative">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
          <div className="w-12 h-12 bg-white text-fahasa rounded-xl mx-auto flex items-center justify-center font-bold text-3xl mb-3 shadow-lg">
            F
          </div>
          <h2 className="text-2xl font-bold text-white">
            {isLoginView ? "Đăng nhập" : "Tạo tài khoản mới"}
          </h2>
          <p className="text-fahasa-light text-sm mt-1">
            {isLoginView
              ? "Chào mừng bạn quay trở lại với Fahasa!"
              : "Trở thành thành viên để nhận nhiều ưu đãi"}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginView && (
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">
                  Họ và tên
                </label>
                <div className="relative">
                  <UserIcon
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={18}
                  />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa transition-all text-sm"
                    placeholder="Nhập họ và tên"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">
                Email
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa transition-all text-sm"
                  placeholder="Nhập email của bạn"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-700">
                  Mật khẩu
                </label>
                {isLoginView && (
                  <a
                    href="#"
                    className="text-xs text-fahasa hover:underline font-medium"
                  >
                    Quên mật khẩu?
                  </a>
                )}
              </div>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-fahasa/20 focus:border-fahasa transition-all text-sm"
                  placeholder="Nhập mật khẩu"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 mt-2 bg-fahasa text-white font-bold rounded-lg hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20"
            >
              {isLoginView ? "Đăng Nhập" : "Đăng Ký"}
            </button>
          </form>

          {/* Toggle View */}
          <div className="mt-6 text-center text-sm text-slate-600">
            {isLoginView ? (
              <p>
                Chưa có tài khoản?{" "}
                <button
                  onClick={() => setIsLoginView(false)}
                  className="text-fahasa font-bold hover:underline"
                >
                  Đăng ký ngay
                </button>
              </p>
            ) : (
              <p>
                Đã có tài khoản?{" "}
                <button
                  onClick={() => setIsLoginView(true)}
                  className="text-fahasa font-bold hover:underline"
                >
                  Đăng nhập
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
