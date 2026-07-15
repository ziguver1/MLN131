export interface Artifact {
  id: number;
  title: string;
  category: 'Tín ngưỡng' | 'Mê tín' | 'Mê tín dị đoan';
  description: string;
  analysis: string;
}

export const artifacts: Artifact[] = [
  {
    id: 1,
    title: "Thờ cúng Tổ tiên",
    category: "Tín ngưỡng",
    description: "Thắp hương cầu nguyện trước bàn thờ tổ tiên vào các dịp Tết, giỗ chạp để bày tỏ lòng hiếu kính và biết ơn.",
    analysis: "Đây là nét văn hóa truyền thống tốt đẹp của người Việt, phản ánh đạo lý 'Uống nước nhớ nguồn', gắn kết gia đình và không mang tính cuồng tín hay trục lợi."
  },
  {
    id: 2,
    title: "Kiêng quét nhà ngày mùng 1",
    category: "Mê tín",
    description: "Tránh dùng chổi quét dọn nhà cửa vào ngày đầu năm vì tin rằng làm như vậy sẽ quét đi tài lộc và may mắn của gia đình.",
    analysis: "Niềm tin dân gian xuất phát từ thói quen tâm lý mong cầu may mắn, không có cơ sở khoa học thực tế nhưng mang tính vô hại, không gây hậu quả tiêu cực cho xã hội."
  },
  {
    id: 3,
    title: "Giải hạn lừa đảo bằng bùa chú",
    category: "Mê tín dị đoan",
    description: "Nhờ thầy pháp làm lễ gọi hồn, ép người bệnh uống tàn nhang và bùa chú để đuổi tà thay vì đưa đến bệnh viện chữa trị.",
    analysis: "Hành vi cực đoan lợi dụng sự thiếu hiểu biết và lo sợ của người dân để lừa đảo trục lợi, gây tổn hại trực tiếp tới sức khỏe, tính mạng con người và vi phạm pháp luật."
  },
  {
    id: 4,
    title: "Giỗ Tổ Hùng Vương",
    category: "Tín ngưỡng",
    description: "Hành hương về Đền Hùng dâng hương tưởng nhớ các vị vua có công dựng nước vào ngày mùng 10 tháng 3 âm lịch.",
    analysis: "Tín ngưỡng thờ cúng Hùng Vương đã được UNESCO công nhận là Di sản phi vật thể nhân loại, thể hiện lòng yêu nước sâu sắc và ý thức đoàn kết cộng đồng."
  },
  {
    id: 5,
    title: "Đốt vàng mã khổng lồ",
    category: "Mê tín",
    description: "Mua sắm và đốt lượng lớn mô hình giấy như xe hơi, biệt thự, đồ công nghệ để mong người âm có cuộc sống đầy đủ.",
    analysis: "Hành vi xuất phát từ mong muốn báo hiếu tâm linh vô hại nhưng bị đẩy lên mức thái quá, gây lãng phí tiền bạc nghiêm trọng và tác động xấu đến môi trường."
  },
  {
    id: 6,
    title: "Tránh mua nhà số 4 và 13",
    category: "Mê tín",
    description: "Tránh chọn tầng 4, tầng 13 hoặc biển số xe có các số này vì lo sợ gặp phải xui xẻo hoặc tai ương bất ngờ.",
    analysis: "Niềm tin cảm tính vào các biểu tượng số học không dựa trên bất kỳ cơ sở khoa học nào, tạo ra những rào cản và nỗi sợ tâm lý vô căn cứ trong sinh hoạt."
  },
  {
    id: 7,
    title: "Dụ dỗ uống tàn hương trừ tà",
    category: "Mê tín dị đoan",
    description: "Thầy cúng phán người bị trầm cảm là bị ma nhập, thực hiện đánh đập và bắt uống nước thải bàn thờ để giải trừ tai kiếp.",
    analysis: "Hành vi phản khoa học, mang tính bạo lực và ngược đãi, cản trở việc tiếp cận y tế hiện đại, đe dọa nghiêm trọng đến tính mạng và nhân phẩm người bệnh."
  },
  {
    id: 8,
    title: "Thờ cúng Thần Tài, Thổ Địa",
    category: "Tín ngưỡng",
    description: "Lập ban thờ đặt dưới đất tại các cửa hàng, thắp hương mỗi sáng cầu mua may bán đắt và thuận lợi kinh doanh.",
    analysis: "Nét văn hóa tín ngưỡng bình dị của cư dân đô thị, thể hiện mong ước chính đáng về cuộc sống ấm no và may mắn trong lao động sản xuất hàng ngày."
  },
  {
    id: 9,
    title: "Xem ngày lành kết hôn",
    category: "Mê tín",
    description: "Đi tìm thầy xem tuổi, chọn ngày lành tháng tốt, giờ hoàng đạo để tổ chức đám cưới hoặc khai trương cửa hàng.",
    analysis: "Là thói quen tâm lý lâu đời nhằm tạo sự an tâm và tự tin trước các sự kiện trọng đại của cuộc đời, không gây nguy hại hay tổn thất nghiêm trọng cho xã hội."
  },
  {
    id: 10,
    title: "Lập tà đạo ép dỡ bàn thờ tổ tiên",
    category: "Mê tín dị đoan",
    description: "Tổ chức hội nhóm cực đoan tuyên truyền ngày tận thế, ép buộc tín đồ dỡ bỏ bàn thờ tổ tiên và hiến nộp tài sản cá nhân.",
    analysis: "Hoạt động cuồng tín làm băng hoại đạo đức xã hội, hủy hoại các giá trị gia đình truyền thống, trục lợi tài sản bất chính và làm mất trật tự an ninh xã hội."
  }
];
