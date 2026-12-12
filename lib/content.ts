/**
 * Nội dung chữ của landing. Sửa câu chữ ở đây, không cần đụng vào giao diện.
 * Lưu ý: nội dung phải khớp với Điều khoản sử dụng (XG-CUS-001) và Đề án đã nộp.
 */

export const heroStats = [
  { value: "4 bước", desktop: "Quy trình vận hành rõ ràng", mobile: "Quy trình rõ ràng" },
  { value: "Theo % bill", desktop: "Cửa hàng chủ động ưu đãi", mobile: "Chủ động mức ưu đãi" },
  { value: "Đà Nẵng", desktop: "Hỗ trợ trực tiếp tại địa phương", mobile: "Hỗ trợ trực tiếp" },
];

export const features = [
  { icon: "♜", title: "Ưu đãi quán quen", lines: ["Ưu đãi theo điều kiện", "của từng cửa hàng"] },
  { icon: "🛒", title: "Quyền lợi tại điểm bán", lines: ["Ưu đãi theo điều kiện", "của từng cửa hàng"] },
  { icon: "▤", title: "Khám phá quanh bạn", lines: ["Ưu tiên cửa hàng", "tại Đà Nẵng"] },
  { icon: "♟", title: "Mạng lưới đối tác", lines: ["Nhiều điểm bán, nhiều", "quyền lợi thiết thực"] },
];

export const benefits = [
  {
    variant: "benefit-feature",
    image: "/images/uu-dai-thanh-vien.png",
    alt: "Món ăn tại cửa hàng địa phương dành cho thành viên Xoài Go",
    index: "01 / MEMBER PERKS",
    title: ["Ưu đãi", "thành viên."],
    text: "Tích lũy và sử dụng quyền lợi tại mạng lưới đối tác theo điều kiện chương trình.",
  },
  {
    variant: "benefit-warm",
    image: "/images/kham-pha-diem-ban.png",
    alt: "Người tiêu dùng cùng tham gia mua sắm",
    index: "02 / LOCAL DISCOVERY",
    title: ["Khám phá", "điểm bán."],
    text: "Tìm kiếm địa điểm ăn uống, đồ uống và dịch vụ thiết yếu tại Đà Nẵng.",
  },
  {
    variant: "benefit-green",
    image: "/images/ro-gia-ro-dieu-kien.png",
    alt: "Thực phẩm tươi tại cửa hàng",
    index: "03 / CONSUMER RIGHTS",
    title: ["Rõ giá,", "rõ điều kiện."],
    text: "Quyền lợi được ghi nhận và sử dụng theo điều khoản từng chương trình, hiển thị rõ để người dùng dễ theo dõi.",
  },
];

export const merchantPoints = [
  "Chủ động thiết lập mức ưu đãi theo % trên bill, phù hợp biên lợi nhuận",
  "Thu hút khách hàng địa phương và thúc đẩy khách quay lại nhiều lần",
  "Theo dõi giao dịch, đối soát rõ ràng và vận hành linh hoạt theo từng chương trình",
];

export const howSteps = [
  { title: "Kết nối cửa hàng", text: "Tiếp nhận thông tin điểm bán và nhu cầu kinh doanh tại Đà Nẵng." },
  { title: "Thiết lập ưu đãi theo % trên bill", text: "Cửa hàng chủ động chọn mức ưu đãi, thời gian và điều kiện phù hợp." },
  { title: "Tích lũy và sử dụng quyền lợi", text: "Khách hàng nhận và sử dụng quyền lợi tại mạng lưới đối tác theo chương trình." },
  { title: "Theo dõi và đối soát minh bạch", text: "Thông tin giao dịch và quyền lợi được ghi nhận tập trung để cửa hàng dễ kiểm soát." },
];

export const faqs: [question: string, answer: string][] = [
  ["Xoài Go là gì?", "Xoài Go là nền tảng kết nối tiêu dùng địa phương, liên kết người tiêu dùng với cửa hàng, quán ăn và đơn vị cung cấp dịch vụ. Người dùng khám phá điểm bán, tích lũy và sử dụng quyền lợi trong mạng lưới đối tác theo điều kiện từng chương trình."],
  ["Xoài Go đang triển khai ở đâu?", "Xoài Go kết nối cửa hàng và người tiêu dùng tại Đà Nẵng. Đội ngũ hỗ trợ trực tiếp tại địa phương, đồng hành cùng cửa hàng trong quá trình thiết lập chương trình và hướng dẫn vận hành."],
  ["Tham gia Xoài Go như thế nào?", "Cửa hàng đăng ký thông tin, trao đổi với đội ngũ Xoài Go để thống nhất chương trình phù hợp, sau đó được hướng dẫn thiết lập và vận hành. Người tiêu dùng truy cập ứng dụng khách để khám phá điểm bán và quyền lợi đang áp dụng."],
  ["Xoài Go có trực tiếp bán hàng hoặc giữ tiền thanh toán không?", "Theo mô hình hiện tại, cửa hàng là bên trực tiếp bán hàng hoặc cung cấp dịch vụ và nhận thanh toán từ khách. Xoài Go không trực tiếp thu, giữ hoặc chi hộ tiền thanh toán cho giao dịch giữa khách hàng và cửa hàng."],
  ["Quyền lợi tại cửa hàng được áp dụng thế nào?", "Mỗi cửa hàng chủ động thiết lập mức ưu đãi, thời hạn và điều kiện áp dụng. Thông tin được công bố trước để khách hàng biết rõ quyền lợi khi giao dịch."],
  ["Ưu đãi và điểm thưởng được tính thế nào?", "Mức ưu đãi, điều kiện áp dụng, thời hạn và cách ghi nhận hoặc sử dụng điểm (nếu có) được công bố theo từng chương trình. Người dùng nên xem thông tin chi tiết trên ứng dụng trước khi xác nhận sử dụng; không có một tỷ lệ ưu đãi chung áp dụng cho mọi cửa hàng."],
  ["Cửa hàng tham gia Xoài Go được lợi gì?", "Cửa hàng có thêm kênh tiếp cận khách hàng địa phương, giới thiệu sản phẩm và dịch vụ, triển khai ưu đãi linh hoạt theo biên lợi nhuận và khuyến khích khách quay lại. Phí hợp tác và cách đối soát được thỏa thuận rõ trước khi triển khai."],
  ["Ai chịu trách nhiệm về hàng hóa và dịch vụ?", "Cửa hàng trực tiếp cung cấp hàng hóa hoặc dịch vụ chịu trách nhiệm về chất lượng, giá bán, hóa đơn, giao nhận, đổi trả và bảo hành theo quy định áp dụng. Xoài Go tiếp nhận phản ánh liên quan đến nền tảng và phối hợp với cửa hàng xử lý theo quy định và thỏa thuận của các bên."],
  ["Cửa hàng được hỗ trợ khi tham gia ra sao?", "Đội ngũ Xoài Go hỗ trợ trực tiếp tại Đà Nẵng, đồng hành cùng cửa hàng thiết lập ưu đãi theo phần trăm hóa đơn, hướng dẫn ghi nhận quyền lợi và thống nhất quy trình theo dõi, đối soát trước khi triển khai."],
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
  note:
    "Con số chỉ để tham khảo, tính theo mức ưu đãi 10% khi chi tiêu tại cửa hàng đối tác. Mức ưu đãi thực tế do từng cửa hàng công bố và được ghi nhận dưới dạng điểm thưởng/voucher theo Điều khoản sử dụng.",
};
