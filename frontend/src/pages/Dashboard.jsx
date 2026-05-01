import { Users, Mail, Eye, TrendingUp } from "lucide-react";

const StatCard = ({ title, value, icon, trend, isPositive }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 text-sm font-medium">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 mt-2">{value}</h3>
      </div>
      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
        {icon}
      </div>
    </div>
    <div className="mt-4 flex items-center gap-2">
      <span
        className={`flex items-center text-sm font-medium ${isPositive ? "text-emerald-600" : "text-red-500"}`}
      >
        <TrendingUp
          size={16}
          className={`mr-1 ${!isPositive && "rotate-180"}`}
        />
        {trend}
      </span>
      <span className="text-slate-400 text-sm">vs tháng trước</span>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Tổng quan</h2>
          <p className="text-slate-500">
            Chào mừng bạn trở lại, xem qua các số liệu hôm nay.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tổng liên hệ"
          value="1,248"
          icon={<Mail size={24} />}
          trend="+12.5%"
          isPositive={true}
        />
        <StatCard
          title="Chưa đọc"
          value="45"
          icon={<Eye size={24} />}
          trend="-2.4%"
          isPositive={true}
        />
        <StatCard
          title="Khách hàng mới"
          value="128"
          icon={<Users size={24} />}
          trend="+8.1%"
          isPositive={true}
        />
        <StatCard
          title="Tỷ lệ phản hồi"
          value="94%"
          icon={<TrendingUp size={24} />}
          trend="+4.1%"
          isPositive={true}
        />
      </div>

      {/* Placeholders for charts or other widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">
            Biểu đồ liên hệ theo tháng
          </h3>
          <div className="flex h-[300px] items-center justify-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
            <span className="text-slate-400">
              Khu vực biểu đồ (Đang cập nhật)
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">
            Hoạt động gần đây
          </h3>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-2 h-2 mt-2 rounded-full bg-blue-500"></div>
                <div>
                  <p className="text-sm font-medium text-slate-700">
                    Nguyễn Văn A đã gửi liên hệ mới
                  </p>
                  <p className="text-xs text-slate-400">10 phút trước</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
