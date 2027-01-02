/**
 * grade11Questions.ts
 * Ngân hàng câu hỏi trọng tâm ôn thi TN THPT 2026 – Địa lí 11 (SGK Kết nối tri thức với cuộc sống)
 * Đầy đủ 3 dạng thức: Phần I (Trắc nghiệm), Phần II (Đúng/Sai), Phần III (Trả lời ngắn)
 */

import { Question } from '../types';

export const grade11Questions: Question[] = [
  // ===================== PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (24 câu) =====================
  {
    id: 'kntt_g11_mc1',
    type: 'multiple_choice',
    text: 'Nhóm nước phát triển trên thế giới hiện nay có đặc điểm nổi bật nào sau đây về kinh tế - xã hội?',
    options: [
      'GNI bình quân đầu người cao, chỉ số HDI rất cao và ngành dịch vụ chiếm tỉ trọng lớn nhất trong GDP.',
      'Tỉ lệ lao động trong nông nghiệp chiếm trên 60% và tuổi thọ trung bình thấp.',
      'Tỉ suất gia tăng dân số tự nhiên rất cao và cơ cấu dân số trẻ.',
      'Xuất khẩu chủ yếu là nguyên liệu thô và nông sản chưa qua chế biến.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 11: Kinh tế - xã hội thế giới',
    lesson: 'Địa 11 - Bài 1: Sự khác biệt về trình độ phát triển kinh tế - xã hội của các nhóm nước',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Nhóm nước phát triển có GNI/người cao, chỉ số phát triển con người (HDI) ở mức rất cao, tuổi thọ cao và khu vực dịch vụ chiếm tỉ trọng lớn nhất trong cơ cấu GDP.',
    tips: 'Nước phát triển = GNI/người cao + HDI rất cao + Dịch vụ lớn nhất.'
  },
  {
    id: 'kntt_g11_mc2',
    type: 'multiple_choice',
    text: 'Biểu hiện rõ nét nhất của toàn cầu hóa kinh tế hiện nay là',
    options: [
      'các quốc gia hạn chế hoàn toàn việc trao đổi hàng hóa qua biên giới.',
      'thương mại thế giới phát triển mạnh, đầu tư nước ngoài tăng nhanh và vai trò ngày càng lớn của các công ty đa quốc gia.',
      'thu hẹp quy mô của thị trường tài chính quốc tế.',
      'xóa bỏ toàn bộ các tổ chức liên kết kinh tế khu vực.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Kinh tế - xã hội thế giới',
    lesson: 'Địa 11 - Bài 2: Toàn cầu hóa và khu vực hóa kinh tế',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Toàn cầu hóa kinh tế biểu hiện qua sự tăng nhanh của thương mại quốc tế, dòng vốn đầu tư trực tiếp nước ngoài (FDI), thị trường tài chính mở rộng và mạng lưới các tập đoàn đa quốc gia.',
    tips: 'Toàn cầu hóa: Thương mại tăng + FDI tăng + Công ty đa quốc gia + Tài chính toàn cầu.'
  },
  {
    id: 'kntt_g11_mc3',
    type: 'multiple_choice',
    text: 'Tổ chức nào sau đây giữ vai trò trung tâm trong việc xây dựng luật lệ thương mại toàn cầu và giải quyết tranh chấp thương mại giữa các quốc gia thành viên?',
    options: [
      'Tổ chức Y tế Thế giới (WHO).',
      'Tổ chức Thương mại Thế giới (WTO).',
      'Quỹ Nhi đồng Liên hợp quốc (UNICEF).',
      'Tổ chức Giáo dục, Khoa học và Văn hóa (UNESCO).'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Kinh tế - xã hội thế giới',
    lesson: 'Địa 11 - Bài 4: Một số tổ chức quốc tế và khu vực, an ninh toàn cầu',
    cognitiveLevel: 'Nhận biết',
    explanation: 'WTO (World Trade Organization) là tổ chức quốc tế duy nhất điều phối các quy tắc thương mại giữa các quốc gia, hướng tới tự do hóa thương mại toàn cầu.',
    tips: 'Thương mại toàn cầu = WTO; Tiền tệ = IMF; Liên hợp quốc = UN.'
  },
  {
    id: 'kntt_g11_mc4',
    type: 'multiple_choice',
    text: 'Đặc điểm nổi bật về quá trình đô thị hóa ở khu vực Mỹ La tinh hiện nay là',
    options: [
      'tỉ lệ dân thành thị rất thấp, dưới 30%.',
      'quá trình đô thị hóa hoàn toàn đồng bộ với trình độ công nghiệp hóa.',
      'tỉ lệ dân thành thị rất cao (trên 80%) nhưng còn nhiều đô thị hóa tự phát.',
      'không có các siêu đô thị quy mô trên 10 triệu dân.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 6: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Mỹ La tinh',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Mỹ La tinh có tỉ lệ dân thành thị cao hàng đầu trong nhóm đang phát triển (trên 80%) với nhiều siêu đô thị (Sao Pao-lô, Mê-hi-cô Xi-ti, Bu-ê-nốt Ai-rét...), song đô thị hóa nhanh hơn công nghiệp hóa gây sức ép việc làm, nhà ở.',
    tips: 'Mỹ La tinh: Tỉ lệ dân thành thị rất cao (>80%), còn hiện tượng đô thị hóa tự phát.'
  },
  {
    id: 'kntt_g11_mc5',
    type: 'multiple_choice',
    text: 'Rừng mưa nhiệt đới A-ma-dôn ở khu vực Mỹ La tinh có vai trò sinh thái toàn cầu đặc biệt quan trọng vì',
    options: [
      'là khu vực cung cấp nguồn dầu mỏ lớn nhất thế giới.',
      'là nơi có khí hậu băng giá quanh năm.',
      'chỉ có giá trị duy nhất là khai thác gỗ xuất khẩu.',
      'là "lá phổi xanh" điều hòa khí hậu, hấp thụ CO₂ và bảo tồn đa dạng sinh học hàng đầu Trái Đất.'
    ],
    correctAnswerIndex: 3,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 6: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Mỹ La tinh',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Rừng A-ma-dôn là khu rừng mưa nhiệt đới lớn nhất thế giới, giữ vai trò điều hòa khí hậu toàn cầu, dự trữ nguồn gen sinh vật vô cùng phong phú.',
    tips: 'A-ma-dôn = Lá phổi xanh, đa dạng sinh học bậc nhất thế giới.'
  },
  {
    id: 'kntt_g11_mc6',
    type: 'multiple_choice',
    text: 'Bốn mặt tự do lưu thông trong Thị trường chung châu Âu của Liên minh châu Âu (EU) bao gồm tự do di chuyển về',
    options: [
      'hàng hóa, con người, dịch vụ và tiền vốn.',
      'quân đội, biên giới, thuế quan và tiền tệ.',
      'nông sản, khoáng sản, năng lượng và đất đai.',
      'giáo dục, y tế, du lịch và thể thao.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Thị trường chung châu Âu (EU) đảm bảo 4 quyền tự do lưu thông cốt lõi: tự do di chuyển hàng hóa, dịch vụ, tiền vốn và con người giữa các nước thành viên.',
    tips: '4 tự do của EU: Hàng hóa – Con người – Dịch vụ – Tiền vốn.'
  },
  {
    id: 'kntt_g11_mc7',
    type: 'multiple_choice',
    text: 'Ý nghĩa kinh tế quan trọng nhất của việc nhiều nước thành viên Liên minh châu Âu (EU) sử dụng đồng tiền chung Ơ-rô (Euro) là',
    options: [
      'xóa bỏ hoàn toàn sự chênh lệch thu nhập giữa các quốc gia.',
      'nâng cao sức cạnh tranh của thị trường chung, xóa bỏ rủi ro chuyển đổi tiền tệ và thuận lợi cho luân chuyển vốn.',
      'làm tăng chi phí giao dịch giữa các doanh nghiệp trong khối.',
      'tách biệt hoàn toàn kinh tế châu Âu khỏi thương mại thế giới.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Đồng tiền chung Euro giúp giảm chi phí giao dịch, loại bỏ rủi ro tỷ giá hối đoái nội khối, tăng tính minh bạch giá cả và nâng cao vị thế tài chính của EU.',
    tips: 'Đồng Euro → Xóa rủi ro tỷ giá, thuận lợi chuyển vốn, tăng sức cạnh tranh EU.'
  },
  {
    id: 'kntt_g11_mc8',
    type: 'multiple_choice',
    text: 'Điều kiện tự nhiên thuận lợi bậc nhất để khu vực Đông Nam Á phát triển mạnh nền nông nghiệp nhiệt đới (lúa gạo, cây công nghiệp lâu năm) là',
    options: [
      'khí hậu ôn đới lục địa có mùa đông lạnh kéo dài.',
      'diện tích hoang mạc và bán hoang mạc rất rộng lớn.',
      'khí hậu nhiệt đới ẩm gió mùa và xích đạo, đất phù sa và đất badan màu mỡ.',
      'lượng mưa rất ít, chủ yếu dựa vào băng tuyết tan.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 11: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Đông Nam Á',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Đông Nam Á nằm trong đới nóng, khí hậu nhiệt đới gió mùa và xích đạo ẩm, mạng lưới sông lớn bồi đắp đồng bằng phù sa cùng diện tích đất badan rộng lớn rất thuận lợi cho lúa gạo, cà phê, cao su, hồ tiêu, cọ dầu.',
    tips: 'Đông Nam Á: Nhiệt đới ẩm + Xích đạo + Phù sa & Badan → Lúa gạo & cây công nghiệp nhiệt đới.'
  },
  {
    id: 'kntt_g11_mc9',
    type: 'multiple_choice',
    text: 'Quốc gia nào ở khu vực Đông Nam Á có nền kinh tế phát triển nhất với vị thế trung tâm tài chính, cảng biển và dịch vụ hàng đầu thế giới?',
    options: [
      'Xin-ga-po.',
      'Lào.',
      'Cam-pu-chia.',
      'Mi-an-ma.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 12: Kinh tế khu vực Đông Nam Á',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Xin-ga-po nằm ở vị trí chiến lược trên eo biển Ma-lắc-ca, là quốc gia phát triển hàng đầu Đông Nam Á với trung tâm tài chính, cảng trung chuyển và công nghệ cao bậc nhất thế giới.',
    tips: 'Xin-ga-po: Trung tâm tài chính, thương mại, cảng trung chuyển số 1 Đông Nam Á.'
  },
  {
    id: 'kntt_g11_mc10',
    type: 'multiple_choice',
    text: 'Ba trụ cột chính của Cộng đồng ASEAN được hình thành từ cuối năm 2015 gồm',
    options: [
      'Cộng đồng Quân sự, Cộng đồng Tiền tệ và Cộng đồng Nông nghiệp.',
      'Cộng đồng Chính trị – An ninh, Cộng đồng Kinh tế và Cộng đồng Văn hóa – Xã hội.',
      'Cộng đồng Công nghiệp, Cộng đồng Dịch vụ và Cộng đồng Du lịch.',
      'Cộng đồng Giáo dục, Cộng đồng Y tế và Cộng đồng Khoa học.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 13: Hiệp hội các quốc gia Đông Nam Á (ASEAN)',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Cộng đồng ASEAN gồm 3 trụ cột: Chính trị – An ninh (APSC), Kinh tế (AEC) và Văn hóa – Xã hội (ASCC).',
    tips: '3 trụ cột ASEAN: Chính trị-An ninh (APSC) + Kinh tế (AEC) + Văn hóa-Xã hội (ASCC).'
  },
  {
    id: 'kntt_g11_mc11',
    type: 'multiple_choice',
    text: 'Nguồn tài nguyên khoáng sản nổi bật nhất, tạo nên vị thế địa kinh tế và địa chính trị đặc biệt của khu vực Tây Nam Á là',
    options: [
      'than đá và quặng sắt.',
      'thiếc và đồng.',
      'dầu mỏ và khí tự nhiên.',
      'bô-xít và vàng.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 15: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Tây Nam Á',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Tây Nam Á (đặc biệt vùng vịnh Péc-xích) chiếm khoảng gần một nửa trữ lượng dầu mỏ và trên 40% trữ lượng khí tự nhiên của thế giới.',
    tips: 'Tây Nam Á = "Rốn dầu" của thế giới (tập trung ở vịnh Péc-xích).'
  },
  {
    id: 'kntt_g11_mc12',
    type: 'multiple_choice',
    text: 'Khó khăn tự nhiên lớn nhất đối với phát triển nông nghiệp và đời sống ở phần lớn khu vực Tây Nam Á là',
    options: [
      'khí hậu khô hạn khắc nghiệt, diện tích hoang mạc rộng lớn và thiếu nguồn nước ngọt.',
      'mưa bão nhiệt đới kéo dài quanh năm gây ngập lụt.',
      'mùa đông băng giá kéo dài hơn 9 tháng.',
      'rừng rậm xích đạo che phủ toàn bộ lãnh thổ.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 16: Kinh tế khu vực Tây Nam Á',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Tây Nam Á chịu tác động của khối khí chí tuyến khô nên khí hậu khô nóng, lượng mưa rất thấp, sông ngòi kém phát triển (trừ lưu vực Ti-grơ và Ơ-phrát), gây thiếu nước ngọt trầm trọng.',
    tips: 'Tây Nam Á: Khô hạn + Hoang mạc + Thiếu nước ngọt.'
  },
  {
    id: 'kntt_g11_mc13',
    type: 'multiple_choice',
    text: 'Dân số Hoa Kỳ tăng nhanh trong lịch sử và có nguồn lao động dồi dào, giàu kinh nghiệm, trình độ cao chủ yếu nhờ yếu tố nào sau đây?',
    options: [
      'Tỉ suất sinh tự nhiên cao nhất thế giới.',
      'Quá trình nhập cư quy mô lớn từ nhiều châu lục trên thế giới.',
      'Không có người di cư sang các khu vực khác.',
      'Chính sách hạn chế phát triển giáo dục đại học.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 18: Vị trí địa lí, điều kiện tự nhiên và dân cư Hoa Kỳ',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Hoa Kỳ là quốc gia có số người nhập cư lớn nhất thế giới; người nhập cư mang lại nguồn nhân lực dồi dào, trẻ hóa lao động và đặc biệt là lực lượng chuyên gia, nhà khoa học chất lượng cao.',
    tips: 'Hoa Kỳ: Quốc gia của người nhập cư → giàu nhân lực chất lượng cao.'
  },
  {
    id: 'kntt_g11_mc14',
    type: 'multiple_choice',
    text: 'Trong cơ cấu GDP của Hoa Kỳ hiện nay, ngành kinh tế nào chiếm tỉ trọng lớn nhất (khoảng gần 80%)?',
    options: [
      'Nông nghiệp, lâm nghiệp và thủy sản.',
      'Công nghiệp khai khoáng.',
      'Công nghiệp xây dựng.',
      'Dịch vụ.'
    ],
    correctAnswerIndex: 3,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 19: Kinh tế Hoa Kỳ',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Hoa Kỳ là nền kinh tế hàng đầu thế giới với cơ cấu hiện đại bậc nhất, trong đó khu vực dịch vụ (tài chính, ngân hàng, thương mại, công nghệ thông tin, vận tải, du lịch) chiếm khoảng 80% GDP.',
    tips: 'Kinh tế Hoa Kỳ: Dịch vụ thống trị (~80% GDP).'
  },
  {
    id: 'kntt_g11_mc15',
    type: 'multiple_choice',
    text: 'Xu hướng chuyển dịch phân bố công nghiệp của Hoa Kỳ trong những thập kỉ gần đây là',
    options: [
      'tập trung hoàn toàn về vùng Đông Bắc truyền thống.',
      'mở rộng mạnh sang vùng phía Nam và ven Thái Bình Dương (Vành đai Mặt Trời) gắn với các ngành công nghệ cao.',
      'di chuyển toàn bộ nhà máy lên bang A-la-xca.',
      'xóa bỏ hoàn toàn các ngành công nghiệp điện tử và hàng không vũ trụ.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 19: Kinh tế Hoa Kỳ',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Sản xuất công nghiệp Hoa Kỳ giảm tỉ trọng các ngành truyền thống ở Đông Bắc và chuyển dịch mạnh xuống phía Nam và ven Thái Bình Dương (như Thung lũng Silicon) với điện tử, phần mềm, hàng không vũ trụ.',
    tips: 'Công nghiệp Hoa Kỳ chuyển dịch: Đông Bắc → Phía Nam & Ven Thái Bình Dương (công nghệ cao).'
  },
  {
    id: 'kntt_g11_mc16',
    type: 'multiple_choice',
    text: 'Ranh giới tự nhiên phân chia phần lãnh thổ Liên bang Nga thành hai bộ phận châu Âu (phía Tây) và châu Á (phía Đông) là',
    options: [
      'dãy núi U-ran.',
      'dãy núi An-pơ.',
      'dãy núi Hi-ma-lay-a.',
      'dãy núi An-đét.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 20: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Liên bang Nga',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Dãy núi U-ran chạy theo hướng Bắc – Nam là ranh giới tự nhiên giữa phần châu Âu (đồng bằng Đông Âu trù phú, tập trung dân cư) và phần châu Á (Xi-bia rộng lớn, giàu khoáng sản, rừng taiga) của Liên bang Nga.',
    tips: 'Dãy U-ran chia nước Nga thành phía Tây (châu Âu) và phía Đông (châu Á).'
  },
  {
    id: 'kntt_g11_mc17',
    type: 'multiple_choice',
    text: 'Ngành công nghiệp trụ cột truyền thống mang lại nguồn ngoại tệ rất lớn cho nền kinh tế Liên bang Nga là',
    options: [
      'sản xuất hàng dệt may xuất khẩu.',
      'lắp ráp điện thoại thông minh.',
      'khai thác dầu mỏ, khí tự nhiên và năng lượng.',
      'chế biến cà phê và cao su tự nhiên.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 21: Kinh tế Liên bang Nga',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Liên bang Nga có trữ lượng khí tự nhiên đứng đầu thế giới cùng trữ lượng dầu mỏ, than đá, quặng sắt rất lớn; công nghiệp năng lượng (dầu khí) là ngành mũi nhọn chủ lực.',
    tips: 'Nga: Cường quốc dầu khí, năng lượng, luyện kim và hàng không vũ trụ.'
  },
  {
    id: 'kntt_g11_mc18',
    type: 'multiple_choice',
    text: 'Khó khăn tự nhiên nổi bật nhất mà Nhật Bản thường xuyên phải đối mặt do nằm trên "Vành đai lửa Thái Bình Dương" là',
    options: [
      'hạn hán kéo dài và sa mạc hóa trên diện rộng.',
      'động đất, núi lửa phun trào và sóng thần.',
      'thiếu đường bờ biển để xây dựng cảng biển.',
      'băng giá bao phủ toàn bộ lãnh thổ quanh năm.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 23: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Nhật Bản',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Nhật Bản là quốc gia quần đảo nằm tại nơi tiếp xúc các mảng kiến tạo thuộc Vành đai lửa Thái Bình Dương nên thường xuyên xảy ra động đất, núi lửa và sóng thần.',
    tips: 'Nhật Bản: Nghèo khoáng sản + Nhiều động đất, núi lửa, sóng thần + Dân số già.'
  },
  {
    id: 'kntt_g11_mc19',
    type: 'multiple_choice',
    text: 'Thách thức lớn nhất về dân cư – xã hội ảnh hưởng tới tăng trưởng kinh tế của Nhật Bản hiện nay là',
    options: [
      'tỉ suất sinh quá cao gây bùng nổ dân số.',
      'trình độ học vấn của người lao động còn thấp.',
      'dân số già hóa nhanh, thiếu hụt nguồn lao động trẻ và chi phí phúc lợi xã hội tăng cao.',
      'tỉ lệ dân thành thị còn rất thấp.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 23: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Nhật Bản',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Nhật Bản có tuổi thọ trung bình cao hàng đầu thế giới nhưng tỉ suất sinh rất thấp → dân số già và giảm dần, gây thiếu hụt lao động và tăng gánh nặng an sinh xã hội.',
    tips: 'Nhật Bản: Dân số siêu già → thiếu lao động trẻ, tăng chi phí an sinh.'
  },
  {
    id: 'kntt_g11_mc20',
    type: 'multiple_choice',
    text: 'Các trung tâm công nghiệp lớn của Nhật Bản tập trung chủ yếu ở dải ven biển phía đông và nam đảo Hôn-su (vùng ven Thái Bình Dương) chủ yếu vì',
    options: [
      'đây là nơi tập trung phần lớn mỏ dầu mỏ và than đá của đất nước.',
      'thuận lợi cho giao thông vận tải biển để nhập khẩu nguyên liệu và xuất khẩu sản phẩm công nghiệp.',
      'có diện tích đồng bằng nội địa rộng lớn nhất châu Á.',
      'không bao giờ chịu ảnh hưởng của bão và sóng thần.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 24: Kinh tế Nhật Bản',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Nhật Bản nghèo khoáng sản, nền công nghiệp phụ thuộc lớn vào nhập khẩu nguyên – nhiên liệu và xuất khẩu sản phẩm, nên các trung tâm công nghiệp (Tô-ky-ô, I-ô-cô-ha-ma, Ô-xa-ca, Na-gôi-a...) tập trung dày đặc ven Thái Bình Dương có nhiều cảng biển lớn.',
    tips: 'Công nghiệp Nhật Bản ven biển Thái Bình Dương → tiện nhập nguyên liệu & xuất khẩu bằng tàu biển.'
  },
  {
    id: 'kntt_g11_mc21',
    type: 'multiple_choice',
    text: 'Sự phân hóa tự nhiên của Trung Quốc thể hiện rõ rệt nhất theo chiều Đông – Tây (lấy kinh tuyến 105°Đ làm ranh giới tương đối), trong đó miền Đông có đặc điểm nổi bật là',
    options: [
      'chủ yếu là núi cao đồ sộ, sơn nguyên hiểm trở và hoang mạc rộng lớn.',
      'tập trung các đồng bằng châu thổ rộng lớn, đất phù sa màu mỡ, khí hậu gió mùa ẩm và dân cư đông đúc.',
      'khí hậu hoang mạc cực kì khô hạn, rất thưa dân.',
      'không có các hệ thống sông lớn chảy qua.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 26: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Trung Quốc',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Miền Đông Trung Quốc gồm các đồng bằng châu thổ rộng lớn (Đông Bắc, Hoa Bắc, Hoa Trung, Hoa Nam), khí hậu gió mùa ẩm, là nơi tập trung phần lớn dân cư, nông nghiệp và công nghiệp của đất nước.',
    tips: 'Trung Quốc: Miền Đông = Đồng bằng, gió mùa ẩm, đông dân, giàu có; Miền Tây = Núi cao, hoang mạc, thưa dân.'
  },
  {
    id: 'kntt_g11_mc22',
    type: 'multiple_choice',
    text: 'Yếu tố nào sau đây là nguyên nhân chính giúp kinh tế vùng duyên hải miền Đông Trung Quốc bứt phá mạnh mẽ từ sau năm 1978?',
    options: [
      'Đóng cửa nền kinh tế, hạn chế đầu tư nước ngoài.',
      'Chính sách cải cách – mở cửa, thành lập các đặc khu kinh tế và thu hút mạnh vốn FDI, công nghệ.',
      'Chỉ tập trung phát triển chăn nuôi du mục trên cao nguyên.',
      'Dựa hoàn toàn vào xuất khẩu nguyên liệu thô chưa qua chế biến.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 27: Kinh tế Trung Quốc',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Từ năm 1978, Trung Quốc thực hiện cải cách mở cửa, xây dựng các đặc khu kinh tế ven biển (Thâm Quyến, Chu Hải, Sán Đầu, Hạ Môn, Hải Nam) thu hút mạnh vốn đầu tư và công nghệ nước ngoài.',
    tips: 'Trung Quốc bứt phá: Cải cách mở cửa (1978) + Đặc khu kinh tế ven biển miền Đông.'
  },
  {
    id: 'kntt_g11_mc23',
    type: 'multiple_choice',
    text: 'Nền kinh tế Ô-xtrây-li-a nổi tiếng trên thế giới với thế mạnh nổi bật ở các lĩnh vực nào sau đây?',
    options: [
      'Công nghiệp khai khoáng (quặng sắt, than đá, khí hóa lỏng), nông nghiệp hàng hóa hiện đại và dịch vụ phát triển cao.',
      'Trồng lúa nước thủ công là nguồn thu nhập duy nhất.',
      'Chủ yếu gia công dệt may bằng lao động giá rẻ.',
      'Không có hoạt động thương mại xuất khẩu khoáng sản.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 29: Thực hành: Tìm hiểu về kinh tế của Ô-xtrây-li-a',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Ô-xtrây-li-a là nền kinh tế phát triển cao, giàu khoáng sản bậc nhất thế giới (quặng sắt, than đá, bô-xít, uranium...), nông nghiệp công nghệ cao (lúa mì, cừu, bò) và dịch vụ giáo dục, tài chính, du lịch rất phát triển.',
    tips: 'Ô-xtrây-li-a = Dịch vụ phát triển + Xuất khẩu khoáng sản & nông sản (lúa mì, len cừu, thịt bò).'
  },
  {
    id: 'kntt_g11_mc24',
    type: 'multiple_choice',
    text: 'Cộng hòa Nam Phi được mệnh danh là một trong những "kho khoáng sản" của thế giới, đặc biệt nổi tiếng với trữ lượng và sản lượng lớn về',
    options: [
      'dầu mỏ và khí đốt lớn nhất thế giới.',
      'cao su tự nhiên và cà phê.',
      'vàng, kim cương, bạch kim (pla-tin) và crôm.',
      'gỗ rừng taiga và than bùn.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 31: Kinh tế Cộng hòa Nam Phi',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Cộng hòa Nam Phi là nền kinh tế phát triển hàng đầu châu Phi, đặc biệt giàu khoáng sản quý hiếm như vàng, kim cương, bạch kim (pla-tin), crôm, mangan và than đá.',
    tips: 'Nam Phi: Vàng, kim cương, bạch kim, crôm.'
  },

  // ===================== PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (6 câu × 4 ý) =====================
  {
    id: 'kntt_g11_tf1',
    type: 'true_false',
    text: 'Cho thông tin về Liên minh châu Âu (EU): "EU là một trong những trung tâm kinh tế, thương mại và tài chính hàng đầu thế giới, đạt mức độ liên kết khu vực sâu rộng bậc nhất hiện nay." Xác định tính Đúng/Sai của các nhận định sau:',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'EU là trung tâm thương mại hàng đầu thế giới, có 4 quyền tự do lưu thông. Tuy nhiên không phải tất cả 27 nước thành viên EU đều sử dụng đồng Euro (một số nước vẫn dùng nội tệ riêng như Ba Lan, Thụy Điển, Đan Mạch...). Liên kết vùng châu Âu giúp phát huy lợi thế các vùng biên giới.',
    tips: 'Lưu ý bẫy hay ra thi: KHÔNG phải 100% nước EU dùng đồng Euro!',
    statements: [
      { id: 'kntt_g11_tf1_a', text: 'a) EU là một trong những trung tâm kinh tế và thương mại hàng đầu trên thế giới.', isTrue: true },
      { id: 'kntt_g11_tf1_b', text: 'b) Tất cả các quốc gia thành viên EU đều bắt buộc phải sử dụng đồng tiền chung Ơ-rô (Euro).', isTrue: false },
      { id: 'kntt_g11_tf1_c', text: 'c) Việc thiết lập Thị trường chung châu Âu giúp hàng hóa, dịch vụ, tiền vốn và con người tự do lưu thông nội khối.', isTrue: true },
      { id: 'kntt_g11_tf1_d', text: 'd) Sự chênh lệch trình độ phát triển giữa các nước thành viên vẫn là một thách thức đối với EU.', isTrue: true }
    ]
  },
  {
    id: 'kntt_g11_tf2',
    type: 'true_false',
    text: 'Cho thông tin về khu vực Đông Nam Á và ASEAN: "Đông Nam Á gồm hai bộ phận là Đông Nam Á lục địa và Đông Nam Á hải đảo, có vị trí cầu nối quan trọng giữa hai đại dương lớn." Xác định tính Đúng/Sai của các nhận định sau:',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 11: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Đông Nam Á',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Đông Nam Á nằm giữa Ấn Độ Dương và Thái Bình Dương, cầu nối lục địa Á – Âu và Ô-xtrây-li-a. Đông Nam Á lục địa có địa hình bị chia cắt bởi các dãy núi và sông lớn; Đông Nam Á hải đảo nhiều núi lửa, động đất. Cơ cấu kinh tế các nước đang chuyển dịch tích cực sang công nghiệp và dịch vụ.',
    tips: 'ĐNA lục địa: sông lớn + đồng bằng châu thổ; ĐNA hải đảo: nhiều đảo + núi lửa, động đất.',
    statements: [
      { id: 'kntt_g11_tf2_a', text: 'a) Đông Nam Á nằm ở vị trí cầu nối giữa lục địa Á – Âu với lục địa Ô-xtrây-li-a và nằm giữa Thái Bình Dương với Ấn Độ Dương.', isTrue: true },
      { id: 'kntt_g11_tf2_b', text: 'b) Khu vực Đông Nam Á hải đảo rất ít xảy ra động đất và núi lửa so với Đông Nam Á lục địa.', isTrue: false },
      { id: 'kntt_g11_tf2_c', text: 'c) Cơ cấu kinh tế của nhiều nước Đông Nam Á đang chuyển dịch theo hướng tăng tỉ trọng công nghiệp và dịch vụ.', isTrue: true },
      { id: 'kntt_g11_tf2_d', text: 'd) Hợp tác trong khuôn khổ ASEAN giúp các nước thành viên mở rộng thị trường, thu hút đầu tư và giữ vững hòa bình khu vực.', isTrue: true }
    ]
  },
  {
    id: 'kntt_g11_tf3',
    type: 'true_false',
    text: 'Cho thông tin về Hoa Kỳ: "Hoa Kỳ có lãnh thổ rộng lớn gồm phần trung tâm Bắc Mỹ, bán đảo A-la-xca và quần đảo Ha-oai; là nền kinh tế có quy mô GDP lớn nhất thế giới." Xét các nhận định sau:',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 19: Kinh tế Hoa Kỳ',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Phần trung tâm Hoa Kỳ phân hóa rõ rệt thành 3 vùng tự nhiên (phía Tây núi Coóc-đi-e, vùng Trung tâm đồng bằng rộng, phía Đông dãy A-pa-lát). Nông nghiệp Hoa Kỳ có trình độ hàng hóa và cơ giới hóa hàng đầu thế giới, dù tỉ trọng trong GDP rất nhỏ (~1%). Dịch vụ chiếm tỉ trọng lớn nhất.',
    tips: 'Nông nghiệp Hoa Kỳ: Tỉ trọng GDP rất nhỏ (~1%) nhưng giá trị sản lượng & xuất khẩu nông sản hàng đầu thế giới!',
    statements: [
      { id: 'kntt_g11_tf3_a', text: 'a) Lãnh thổ rộng lớn và tiếp giáp hai đại dương lớn (Thái Bình Dương và Đại Tây Dương) giúp Hoa Kỳ thuận lợi giao thương toàn cầu.', isTrue: true },
      { id: 'kntt_g11_tf3_b', text: 'b) Nông nghiệp chiếm tỉ trọng lớn nhất trong cơ cấu GDP của Hoa Kỳ hiện nay.', isTrue: false },
      { id: 'kntt_g11_tf3_c', text: 'c) Nền sản xuất nông nghiệp Hoa Kỳ có mức độ cơ giới hóa, chuyên môn hóa và hàng hóa rất cao.', isTrue: true },
      { id: 'kntt_g11_tf3_d', text: 'd) Khoa học – công nghệ hiện đại và nguồn nhân lực chất lượng cao là động lực then chốt giúp Hoa Kỳ duy trì vị thế kinh tế hàng đầu.', isTrue: true }
    ]
  },
  {
    id: 'kntt_g11_tf4',
    type: 'true_false',
    text: 'Cho thông tin về Liên bang Nga: "Liên bang Nga là quốc gia có diện tích lớn nhất thế giới (hơn 17 triệu km²), nằm trên cả hai châu lục Á – Âu với nguồn tài nguyên thiên nhiên vô cùng phong phú." Xét các nhận định sau:',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 20: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Liên bang Nga',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Dân cư Nga phân bố rất không đều, tập trung chủ yếu ở phần lãnh thổ phía Tây (châu Âu), trong khi phía Đông (Xi-bia) rất thưa dân dù giàu tài nguyên. Phía Bắc giáp Bắc Băng Dương bị đóng băng nhiều tháng gây khó khăn cho giao thông biển. Rừng taiga rộng nhất thế giới.',
    tips: 'Nga: Tây (châu Âu) đông dân, đồng bằng; Đông (châu Á) thưa dân, núi & cao nguyên, giàu khoáng sản & rừng taiga.',
    statements: [
      { id: 'kntt_g11_tf4_a', text: 'a) Dân cư Liên bang Nga phân bố tập trung chủ yếu ở phần lãnh thổ phía Đông (khu vực Xi-bia).', isTrue: false },
      { id: 'kntt_g11_tf4_b', text: 'b) Liên bang Nga có diện tích rừng đứng đầu thế giới, chủ yếu là rừng lá kim (rừng taiga).', isTrue: true },
      { id: 'kntt_g11_tf4_c', text: 'c) Phần lớn lãnh thổ Nga có khí hậu ôn đới lục địa và cận cực lạnh giá, gây khó khăn nhất định cho sản xuất nông nghiệp và giao thông.', isTrue: true },
      { id: 'kntt_g11_tf4_d', text: 'd) Công nghiệp năng lượng, luyện kim, chế tạo máy và hàng không vũ trụ là các ngành thế mạnh của Liên bang Nga.', isTrue: true }
    ]
  },
  {
    id: 'kntt_g11_tf5',
    type: 'true_false',
    text: 'Cho thông tin về Nhật Bản: "Dù nghèo tài nguyên khoáng sản và chịu nhiều thiên tai, Nhật Bản vẫn vươn lên trở thành một trong những cường quốc kinh tế, khoa học – công nghệ hàng đầu thế giới." Xét các nhận định sau:',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 24: Kinh tế Nhật Bản',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Nhật Bản có 4 đảo lớn (Hô-cai-đô, Hôn-su, Xi-cô-cư, Kiu-xiu), địa hình chủ yếu là đồi núi (khoảng 80%). Nhật Bản dẫn đầu về người máy (robot), điện tử, ô tô, đóng tàu. Đường biển đặc biệt quan trọng với ngoại thương. Diện tích đất nông nghiệp rất ít nhưng thâm canh cực kì hiện đại.',
    tips: 'Nhật Bản: Đất nông nghiệp ít (<14%), nghèo khoáng sản → thắng nhờ con người, công nghệ, giáo dục & cảng biển.',
    statements: [
      { id: 'kntt_g11_tf5_a', text: 'a) Nhật Bản có nguồn tài nguyên khoáng sản (than đá, dầu mỏ, quặng sắt) rất dồi dào để tự cung cấp cho công nghiệp.', isTrue: false },
      { id: 'kntt_g11_tf5_b', text: 'b) Giao thông vận tải đường biển có vai trò đặc biệt quan trọng đối với hoạt động xuất nhập khẩu của Nhật Bản.', isTrue: true },
      { id: 'kntt_g11_tf5_c', text: 'c) Ngành công nghiệp chế tạo (ô tô, tàu biển, người máy) và công nghiệp điện tử là thế mạnh nổi bật của Nhật Bản.', isTrue: true },
      { id: 'kntt_g11_tf5_d', text: 'd) Dù diện tích đất canh tác ít, nông nghiệp Nhật Bản vẫn đạt năng suất rất cao nhờ áp dụng khoa học – công nghệ hiện đại.', isTrue: true }
    ]
  },
  {
    id: 'kntt_g11_tf6',
    type: 'true_false',
    text: 'Cho thông tin về Trung Quốc: "Trung Quốc là quốc gia có quy mô dân số hàng đầu thế giới và là nền kinh tế lớn thứ hai toàn cầu, đóng vai trò mắt xích quan trọng trong chuỗi cung ứng quốc tế." Xét các nhận định sau:',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 27: Kinh tế Trung Quốc',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Miền Đông Trung Quốc tập trung trên 90% dân số và hầu hết trung tâm công nghiệp lớn; miền Tây đang được đẩy mạnh khai thác năng lượng, khoáng sản và hạ tầng (chiến lược phát triển miền Tây). Trung Quốc đứng đầu thế giới về sản lượng nhiều mặt hàng công nghiệp và nông sản (lúa gạo, lúa mì, lợn, thép, điện...).',
    tips: 'Trung Quốc: Kinh tế thứ 2 thế giới; Đông giàu – Tây đang thu hẹp khoảng cách.',
    statements: [
      { id: 'kntt_g11_tf6_a', text: 'a) Dân cư và các trung tâm công nghiệp lớn của Trung Quốc tập trung chủ yếu ở miền Đông và vùng duyên hải.', isTrue: true },
      { id: 'kntt_g11_tf6_b', text: 'b) Trung Quốc hiện là quốc gia có sản lượng lúa gạo, lúa mì và sản lượng thép thuộc nhóm đứng đầu thế giới.', isTrue: true },
      { id: 'kntt_g11_tf6_c', text: 'c) Khu vực miền Tây Trung Quốc có khí hậu nhiệt đới ẩm gió mùa và nhiều đồng bằng châu thổ rộng nhất cả nước.', isTrue: false },
      { id: 'kntt_g11_tf6_d', text: 'd) Trung Quốc đang đẩy mạnh chuyển dịch từ công nghiệp thâm dụng lao động sang các ngành công nghệ cao như xe điện, AI, viễn thông và năng lượng sạch.', isTrue: true }
    ]
  },

  // ===================== PHẦN III: TRẮC NGHIỆM TRẢ LỜI NGẮN (6 câu) =====================
  {
    id: 'kntt_g11_sa1',
    type: 'short_answer',
    text: 'Cho số liệu thương mại của Trung Quốc năm 2022: trị giá xuất khẩu đạt 3 593,6 tỉ USD, trị giá nhập khẩu đạt 2 716,0 tỉ USD. Hãy tính cán cân xuất nhập khẩu của Trung Quốc năm 2022 (đơn vị: tỉ USD, làm tròn đến 1 chữ số thập phân).',
    correctAnswer: '877,6',
    unit: 'tỉ USD',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 27: Kinh tế Trung Quốc',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Cán cân xuất nhập khẩu = Xuất khẩu - Nhập khẩu = 3 593,6 - 2 716,0 = 877,6 tỉ USD (xuất siêu).',
    tips: 'Cán cân XNK = XK - NK = 3 593,6 - 2 716,0 = 877,6 tỉ USD.'
  },
  {
    id: 'kntt_g11_sa2',
    type: 'short_answer',
    text: 'Năm 2022, tổng kim ngạch xuất nhập khẩu hàng hóa của Hoa Kỳ gồm xuất khẩu 2 064,8 tỉ USD và nhập khẩu 3 375,8 tỉ USD. Hãy tính tỉ trọng xuất khẩu trong tổng kim ngạch xuất nhập khẩu hàng hóa của Hoa Kỳ năm 2022 (đơn vị: %, làm tròn đến 1 chữ số thập phân).',
    correctAnswer: '38,0',
    unit: '%',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 19: Kinh tế Hoa Kỳ',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Tổng XNK = 2 064,8 + 3 375,8 = 5 440,6 tỉ USD. Tỉ trọng xuất khẩu = (2 064,8 / 5 440,6) × 100 ≈ 37,95% → làm tròn đến 1 chữ số thập phân là 38,0%.',
    tips: 'Tỉ trọng XK = [XK / (XK + NK)] × 100.'
  },
  {
    id: 'kntt_g11_sa3',
    type: 'short_answer',
    text: 'Năm 2022, Nhật Bản có diện tích khoảng 377,9 nghìn km² và số dân là 125,1 triệu người. Hãy tính mật độ dân số của Nhật Bản năm 2022 (đơn vị: người/km², làm tròn đến hàng đơn vị).',
    correctAnswer: '331',
    unit: 'người/km²',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 23: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Nhật Bản',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Đổi 125,1 triệu người = 125 100 nghìn người. Mật độ dân số = 125 100 / 377,9 ≈ 331,04 → làm tròn là 331 người/km².',
    tips: '125 100 nghìn người / 377,9 nghìn km² ≈ 331 người/km².'
  },
  {
    id: 'kntt_g11_sa4',
    type: 'short_answer',
    text: 'Năm 2022, Liên bang Nga có diện tích khoảng 17,1 triệu km² và dân số khoảng 144,2 triệu người. Hãy tính mật độ dân số trung bình của Liên bang Nga năm 2022 (đơn vị: người/km², làm tròn đến 1 chữ số thập phân).',
    correctAnswer: '8,4',
    unit: 'người/km²',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 20: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Liên bang Nga',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Mật độ dân số = 144,2 triệu người / 17,1 triệu km² ≈ 8,43 → làm tròn đến 1 chữ số thập phân là 8,4 người/km².',
    tips: 'Cùng đơn vị triệu nên chia thẳng: 144,2 / 17,1 ≈ 8,4 người/km².'
  },
  {
    id: 'kntt_g11_sa5',
    type: 'short_answer',
    text: 'Năm 2022, tổng dân số khu vực Mỹ La tinh là 660 triệu người, trong đó dân số sống ở đô thị là 534,6 triệu người. Hãy tính tỉ lệ dân thành thị của khu vực Mỹ La tinh năm 2022 (đơn vị: %, làm tròn đến hàng đơn vị).',
    correctAnswer: '81',
    unit: '%',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 6: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Mỹ La tinh',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Tỉ lệ dân thành thị = (534,6 / 660) × 100 = 81%.',
    tips: 'Tỉ lệ dân thành thị = (Dân đô thị / Tổng dân số) × 100 = 81%.'
  },
  {
    id: 'kntt_g11_sa6',
    type: 'short_answer',
    text: 'GDP của một quốc gia Đông Nam Á tăng từ 320 tỉ USD năm 2015 lên 480 tỉ USD năm 2023. Hãy tính tốc độ tăng trưởng GDP của quốc gia đó năm 2023 so với năm 2015 (coi năm 2015 = 100%, đơn vị: %).',
    correctAnswer: '150',
    unit: '%',
    topic: 'Địa lí 11: Địa lí khu vực và quốc gia',
    lesson: 'Địa 11 - Bài 12: Kinh tế khu vực Đông Nam Á',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Tốc độ tăng trưởng = (GDP_2023 / GDP_2015) × 100 = (480 / 320) × 100 = 150%.',
    tips: 'Tốc độ tăng trưởng (%) = (Năm sau / Năm gốc) × 100.'
  }
];
