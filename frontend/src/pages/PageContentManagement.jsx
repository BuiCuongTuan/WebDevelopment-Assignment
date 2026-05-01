import { useState } from "react";
import {
  Save,
  Image as ImageIcon,
  Layout,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const InputField = ({ label, icon, ...props }) => (
  <div className="space-y-1.5">
    <label className="text-sm font-medium text-slate-700">{label}</label>
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
        {icon}
      </div>
      <input
        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800"
        {...props}
      />
    </div>
  </div>
);

const TextAreaField = ({ label, ...props }) => (
  <div className="space-y-1.5">
    <label className="text-sm font-medium text-slate-700">{label}</label>
    <textarea
      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-800 min-h-[120px] resize-y"
      {...props}
    />
  </div>
);

const PageContentManagement = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Quản lý Nội dung
          </h2>
          <p className="text-slate-500">
            Chỉnh sửa thông tin hiển thị trên các trang public.
          </p>
        </div>
        <button className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-colors flex items-center gap-2">
          <Save size={18} />
          Lưu thay đổi
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* Tabs Sidebar */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-slate-100 p-4 space-y-2">
          <button
            onClick={() => setActiveTab("home")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
              activeTab === "home"
                ? "bg-white text-blue-600 shadow-sm border border-slate-200/60"
                : "text-slate-600 hover:bg-slate-200/50"
            }`}
          >
            <Layout size={18} />
            Trang Chủ
          </button>
          <button
            onClick={() => setActiveTab("contact")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
              activeTab === "contact"
                ? "bg-white text-blue-600 shadow-sm border border-slate-200/60"
                : "text-slate-600 hover:bg-slate-200/50"
            }`}
          >
            <Phone size={18} />
            Trang Liên Hệ
          </button>
          <button
            onClick={() => setActiveTab("general")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
              activeTab === "general"
                ? "bg-white text-blue-600 shadow-sm border border-slate-200/60"
                : "text-slate-600 hover:bg-slate-200/50"
            }`}
          >
            <ImageIcon size={18} />
            Logo & Hình ảnh
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 md:p-8">
          {activeTab === "home" && (
            <div className="max-w-2xl space-y-6 animate-in fade-in">
              <h3 className="text-lg font-semibold text-slate-800 pb-2 border-b border-slate-100">
                Nội dung Trang chủ
              </h3>
              <InputField
                label="Tiêu đề chính (Banner)"
                icon={<Layout size={16} />}
                defaultValue="Giải pháp công nghệ hàng đầu cho doanh nghiệp"
              />
              <InputField
                label="Tiêu đề phụ"
                icon={<Layout size={16} />}
                defaultValue="Chúng tôi mang đến giải pháp chuyển đổi số toàn diện."
              />
              <TextAreaField
                label="Đoạn giới thiệu ngắn (Về chúng tôi)"
                defaultValue="Công ty chúng tôi được thành lập vào năm 2010 với sứ mệnh..."
              />
            </div>
          )}

          {activeTab === "contact" && (
            <div className="max-w-2xl space-y-6 animate-in fade-in">
              <h3 className="text-lg font-semibold text-slate-800 pb-2 border-b border-slate-100">
                Thông tin Liên hệ
              </h3>
              <InputField
                label="Số điện thoại"
                icon={<Phone size={16} />}
                defaultValue="1900 1234"
              />
              <InputField
                label="Email hỗ trợ"
                icon={<Mail size={16} />}
                defaultValue="support@company.com"
              />
              <InputField
                label="Địa chỉ văn phòng chính"
                icon={<MapPin size={16} />}
                defaultValue="123 Đường Công Nghệ, Quận 1, TP. HCM"
              />
              <TextAreaField
                label="Lời chào trang liên hệ"
                defaultValue="Hãy để lại thông tin, chúng tôi sẽ liên hệ lại với bạn sớm nhất."
              />
            </div>
          )}

          {activeTab === "general" && (
            <div className="max-w-2xl space-y-6 animate-in fade-in">
              <h3 className="text-lg font-semibold text-slate-800 pb-2 border-b border-slate-100">
                Logo và Hình ảnh nhận diện
              </h3>

              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">
                  Logo Website
                </label>
                <div className="flex items-center gap-6">
                  <div className="w-32 h-32 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center bg-slate-50 relative group overflow-hidden cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors">
                    <ImageIcon
                      className="text-slate-400 group-hover:text-blue-500"
                      size={32}
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white text-xs font-medium">
                        Thay đổi
                      </span>
                    </div>
                  </div>
                  <div className="text-sm text-slate-500">
                    <p className="font-medium text-slate-700">
                      Kích thước đề xuất: 256x256px
                    </p>
                    <p>Định dạng: PNG, JPG, SVG.</p>
                    <p>Tối đa 2MB.</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">
                  Ảnh bìa (Banner)
                </label>
                <div className="w-full h-48 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center bg-slate-50 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors group">
                  <div className="text-center">
                    <ImageIcon
                      className="text-slate-400 mx-auto mb-2 group-hover:text-blue-500"
                      size={32}
                    />
                    <span className="text-sm text-slate-500 group-hover:text-blue-600 font-medium">
                      Click để tải ảnh lên
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageContentManagement;
