/**
 * Nội dung chữ của landing. Sửa câu chữ ở đây, không cần đụng vào giao diện.
 * Lưu ý: nội dung phải khớp với Điều khoản sử dụng (XG-CUS-001) và Đề án đã nộp.
 */

/** 3 thẻ ngắn dưới nút ở đầu trang. Mức ưu đãi tối đa do quán tự đặt (≤ 30%). */
export const heroStats = [
  { icon: "qr", tone: "green", value: "Quét QR", desktop: "Tích điểm ngay tại quầy", mobile: "Tích điểm ngay tại quầy" },
  { icon: "megaphone", tone: "gold", value: "Marketing 0đ", desktop: "Quán chỉ chi khi có khách", mobile: "Quán chỉ chi khi có khách" },
  { icon: "discount", tone: "orange", value: "Tới 30%", desktop: "Ưu đãi linh động từng quán", mobile: "Ưu đãi linh động từng quán" },
] as const;

export const benefits = [
  {
    variant: "benefit-feature",
    image: "/images/uu-dai-thanh-vien.webp",
    alt: "Món ăn tại cửa hàng địa phương dành cho thành viên Xoài Go",
    index: "01 · THÀNH VIÊN",
    title: ["Ưu đãi", "thành viên."],
    text: "Tích lũy và sử dụng quyền lợi tại mạng lưới đối tác theo điều kiện chương trình.",
  },
  {
    variant: "benefit-warm",
    image: "/images/kham-pha-diem-ban.webp",
    alt: "Người tiêu dùng cùng tham gia mua sắm",
    index: "02 · KHÁM PHÁ",
    title: ["Khám phá", "điểm bán."],
    text: "Tìm kiếm địa điểm ăn uống, đồ uống và dịch vụ thiết yếu tại Đà Nẵng.",
  },
  {
    variant: "benefit-green",
    image: "/images/ro-gia-ro-dieu-kien.webp",
    alt: "Thực phẩm tươi tại cửa hàng",
    index: "03 · MINH BẠCH",
    title: ["Rõ giá,", "rõ điều kiện."],
    text: "Quyền lợi được ghi nhận và sử dụng theo điều khoản từng chương trình, hiển thị rõ để người dùng dễ theo dõi.",
  },
];

export const merchantPoints = [
  "Chủ động thiết lập mức ưu đãi theo % trên bill, phù hợp biên lợi nhuận",
  "Thu hút khách hàng địa phương và thúc đẩy khách quay lại nhiều lần",
  "Theo dõi giao dịch, đối soát rõ ràng và vận hành linh hoạt theo từng chương trình",
];

/** Phần "Dùng app 4 bước": ảnh chụp app khách hàng thật (public/images/app). */
export const appSteps = [
  { image: "/images/app/kham-pha.webp", title: "Khám phá quán", text: "Tìm quán ăn, cà phê, dịch vụ quanh bạn kèm ưu đãi đang áp dụng.", alt: "Màn hình Khám phá của app Xoài Go" },
  { image: "/images/app/ban-do.webp", title: "Xem trên bản đồ", text: "Thấy ngay quán gần bạn và mức ưu đãi của từng quán.", alt: "Màn hình Bản đồ quán gần bạn" },
  { image: "/images/app/lich-su.webp", title: "Quét QR, tích điểm", text: "Quét mã tại quầy khi thanh toán, điểm thưởng ghi nhận ngay và xem lại mọi lúc.", alt: "Màn hình Lịch sử điểm thưởng" },
];

export const faqs: [question: string, answer: string][] = [
  ["Xoài Go là gì?", "Xoài Go là nền tảng kết nối người tiêu dùng với cửa hàng, quán ăn và dịch vụ địa phương tại Đà Nẵng. Người dùng khám phá điểm bán, tích lũy và sử dụng quyền lợi trong mạng lưới đối tác theo điều kiện từng chương trình."],
  ["Tham gia Xoài Go như thế nào?", "Người tiêu dùng dùng app khách hàng để khám phá điểm bán và quyền lợi đang áp dụng. Cửa hàng đăng ký thông tin, được đội ngũ Xoài Go tại Đà Nẵng hướng dẫn thiết lập chương trình và vận hành."],
  ["Ưu đãi và điểm thưởng được áp dụng thế nào?", "Mỗi cửa hàng tự công bố mức ưu đãi, thời hạn và điều kiện áp dụng; không có một tỷ lệ chung cho mọi cửa hàng. Quyền lợi được ghi nhận dưới dạng điểm thưởng/voucher — người dùng nên xem chi tiết trên app trước khi sử dụng."],
  ["Xoài Go có trực tiếp bán hàng hoặc giữ tiền thanh toán không?", "Không. Cửa hàng là bên trực tiếp bán hàng hoặc cung cấp dịch vụ và nhận thanh toán từ khách. Xoài Go không thu, giữ hoặc chi hộ tiền thanh toán giữa khách hàng và cửa hàng."],
  ["Ai chịu trách nhiệm về hàng hóa và dịch vụ?", "Cửa hàng chịu trách nhiệm về chất lượng, giá bán, hóa đơn, đổi trả và bảo hành. Xoài Go tiếp nhận phản ánh liên quan đến nền tảng và phối hợp với cửa hàng xử lý theo quy định."],
];

/**
 * Công cụ "Ước tính tiết kiệm". Đổi khoảng kéo hoặc tỷ lệ ở đây.
 * Tỷ lệ 10% là mức ưu đãi mặc định để tham khảo — mỗi cửa hàng tự công bố mức thực tế.
 */
export const SAVINGS = {
  rate: 0.1,
  min: 2_000_000,
  max: 50_000_000,
  step: 500_000,
  defaultSpend: 10_000_000,
  note: "Số tham khảo. Mức thực nhận tuỳ khuyến mại của từng quán (từ 10%, nhiều quán 15–20%); khách nhận 70% mức này dưới dạng điểm thưởng, tỷ lệ theo từng thời kỳ.",
};
