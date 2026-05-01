const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-fahasa text-white rounded-lg flex items-center justify-center font-bold text-2xl">
                F
              </div>
              <span className="text-2xl font-bold text-fahasa tracking-tight">
                FAHASA
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Lầu 5, 387-389 Hai Bà Trưng Quận 3 TP HCM
              <br />
              Công Ty Cổ Phần Phát Hành Sách TP HCM - FAHASA
              <br />
              60 - 62 Lê Lợi, Quận 1, TP. HCM, Việt Nam
            </p>
            <p className="text-sm text-slate-500">
              <span className="font-medium text-slate-700">Email:</span>{" "}
              info@fahasa.com
            </p>
            <p className="text-sm text-slate-500">
              <span className="font-medium text-slate-700">Hotline:</span>{" "}
              1900636467
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase text-sm tracking-wider">
              Dịch Vụ
            </h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Điều khoản sử dụng
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Chính sách bảo mật thông tin
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Chính sách bảo mật thanh toán
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Giới thiệu Fahasa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Hệ thống trung tâm - nhà sách
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase text-sm tracking-wider">
              Hỗ Trợ
            </h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Chính sách đổi - trả - hoàn tiền
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Chính sách bảo hành - bồi hoàn
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Chính sách vận chuyển
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Chính sách khách sỉ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-fahasa transition-colors">
                  Phương thức thanh toán
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-bold text-slate-800 mb-6 uppercase text-sm tracking-wider">
              Tải Ứng Dụng
            </h4>
            <div className="flex gap-4 mb-8">
              <div className="w-24 h-24 bg-slate-100 rounded-xl p-2 border border-slate-200">
                {/* Placeholder for QR Code */}
                <div className="w-full h-full border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center text-xs text-slate-400 font-medium">
                  QR CODE
                </div>
              </div>
              <div className="space-y-2 flex flex-col justify-center">
                <div className="h-10 w-32 bg-slate-800 rounded-lg flex items-center justify-center text-white text-xs font-medium cursor-pointer hover:bg-slate-700">
                  App Store
                </div>
                <div className="h-10 w-32 bg-slate-800 rounded-lg flex items-center justify-center text-white text-xs font-medium cursor-pointer hover:bg-slate-700">
                  Google Play
                </div>
              </div>
            </div>

            <h4 className="font-bold text-slate-800 mb-4 uppercase text-sm tracking-wider">
              Phương Thức Thanh Toán
            </h4>
            <div className="grid grid-cols-3 gap-2 mb-6">
              <div className="h-10 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-center p-1.5">
                <img
                  src="/src/assets/vnpay_logo.webp"
                  alt="VNPay"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="h-10 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-center p-1.5">
                <img
                  src="/src/assets/momopay.webp"
                  alt="MoMo"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="h-10 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-center p-1.5">
                <img
                  src="/src/assets/logo_zalopay_2.webp"
                  alt="ZaloPay"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            <h4 className="font-bold text-slate-800 mb-4 uppercase text-sm tracking-wider">
              Đơn Vị Vận Chuyển
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-center p-1.5">
                <img
                  src="/src/assets/giao_hang_nhanh.webp"
                  alt="Giao Hàng Nhanh"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="h-10 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-center p-1.5">
                <img
                  src="/src/assets/vnpost1.webp"
                  alt="VNPost"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="h-10 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-center p-1.5">
                <img
                  src="/src/assets/Logo_viettel_post.webp"
                  alt="Viettel Post"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="h-10 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-center p-1.5">
                <img
                  src="/src/assets/logo_lex.webp"
                  alt="LEX"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 text-center text-sm text-slate-500">
          <p>© 2026 Công Ty Cổ Phần Phát Hành Sách TP HCM - FAHASA.</p>
          <p className="mt-1">
            Giấy chứng nhận ĐKKD số 0304132047 do Sở Kế hoạch và Đầu tư Thành
            phố Hồ Chí Minh cấp ngày 20/12/2005.
          </p>
          <p className="mt-3">
            <a
              href="/admin"
              className="text-xs text-slate-400 hover:text-fahasa transition-colors border border-dashed border-slate-300 px-3 py-1 rounded-md hover:border-fahasa"
            >
              🔒 Trang Quản Trị
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
