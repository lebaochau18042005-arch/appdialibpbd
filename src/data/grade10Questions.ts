/**
 * grade10Questions.ts
 * Ngân hàng câu hỏi trọng tâm ôn thi TN THPT 2026 – Địa lí 10 (SGK Kết nối tri thức với cuộc sống)
 * Đầy đủ 3 dạng thức: Phần I (Trắc nghiệm), Phần II (Đúng/Sai), Phần III (Trả lời ngắn)
 */

import { Question } from '../types';

export const grade10Questions: Question[] = [
  // ===================== PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (24 câu) =====================
  {
    id: 'kntt_g10_mc1',
    type: 'multiple_choice',
    text: 'Để thể hiện sự phân bố của các điểm dân cư, các trung tâm công nghiệp hoặc mỏ khoáng sản phân bố theo từng điểm cụ thể trên bản đồ, người ta thường dùng phương pháp nào sau đây?',
    options: [
      'Phương pháp chấm điểm.',
      'Phương pháp kí hiệu.',
      'Phương pháp khoanh vùng.',
      'Phương pháp kí hiệu đường chuyển động.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 2: Một số phương pháp biểu hiện các đối tượng địa lí trên bản đồ',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Phương pháp kí hiệu dùng để biểu hiện các đối tượng địa lí phân bố theo những điểm cụ thể như mỏ khoáng sản, nhà máy điện, trung tâm công nghiệp, sân bay, cảng biển...',
    tips: 'Điểm cụ thể (mỏ, nhà máy, sân bay) → Phương pháp kí hiệu.'
  },
  {
    id: 'kntt_g10_mc2',
    type: 'multiple_choice',
    text: 'Để biểu hiện hướng di chuyển của các cơn bão, các luồng gió hoặc hướng vận chuyển hàng hóa trên bản đồ, phương pháp thích hợp nhất là',
    options: [
      'phương pháp kí hiệu đường chuyển động.',
      'phương pháp bản đồ – biểu đồ.',
      'phương pháp khoanh vùng.',
      'phương pháp chấm điểm.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 2: Một số phương pháp biểu hiện các đối tượng địa lí trên bản đồ',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Phương pháp kí hiệu đường chuyển động thể hiện sự di chuyển của các hiện tượng tự nhiên (gió, bão, dòng biển) và kinh tế - xã hội (luồng di dân, vận chuyển hàng hóa) bằng các mũi tên.',
    tips: 'Có hướng di chuyển (gió, bão, dòng biển, vận chuyển) → Đường chuyển động.'
  },
  {
    id: 'kntt_g10_mc3',
    type: 'multiple_choice',
    text: 'Ứng dụng phổ biến nhất của Hệ thống định vị toàn cầu (GPS) kết hợp với bản đồ số trong đời sống hằng ngày hiện nay là',
    options: [
      'dự báo chính xác thời điểm xảy ra động đất.',
      'thay đổi quy mô lượng mưa theo mùa.',
      'xác định vị trí, tìm đường đi và dẫn đường giao thông.',
      'đo trực tiếp nhiệt độ tâm Trái Đất.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 3: Sử dụng bản đồ trong học tập và đời sống, một số ứng dụng của GPS và bản đồ trong đời sống',
    cognitiveLevel: 'Nhận biết',
    explanation: 'GPS kết hợp bản đồ số giúp xác định chính xác tọa độ vị trí, tìm đường, dẫn đường giao thông, quản lí phương tiện vận tải và cứu hộ cứu nạn.',
    tips: 'GPS = Định vị vị trí, dẫn đường, theo dõi hành trình.'
  },
  {
    id: 'kntt_g10_mc4',
    type: 'multiple_choice',
    text: 'Hệ quả nào sau đây KHÔNG phải do chuyển động tự quay quanh trục của Trái Đất sinh ra?',
    options: [
      'Sự luân phiên ngày và đêm.',
      'Giờ trên Trái Đất và đường chuyển ngày quốc tế.',
      'Sự lệch hướng chuyển động của các vật thể (lực Cô-ri-ô-lít).',
      'Hiện tượng các mùa trong năm.'
    ],
    correctAnswerIndex: 3,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Hiện tượng các mùa trong năm là hệ quả của chuyển động Trái Đất quay quanh Mặt Trời (với trục nghiêng không đổi 66°33′), không phải hệ quả tự quay quanh trục.',
    tips: 'Tự quay quanh trục → Ngày/đêm, Giờ, Lệch hướng. Quay quanh Mặt Trời → Mùa, Ngày đêm dài ngắn theo mùa.'
  },
  {
    id: 'kntt_g10_mc5',
    type: 'multiple_choice',
    text: 'Do tác động của lực Cô-ri-ô-lít, ở bán cầu Bắc vật thể chuyển động theo hướng kinh tuyến sẽ bị lệch về phía nào so với hướng chuyển động ban đầu?',
    options: [
      'Lệch về bên trái.',
      'Lệch về bên phải.',
      'Không bị lệch hướng.',
      'Luôn lệch về phía Xích đạo.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Theo lực Cô-ri-ô-lít: ở bán cầu Bắc vật chuyển động bị lệch về bên PHẢI, ở bán cầu Nam lệch về bên TRÁI theo hướng chuyển động.',
    tips: 'Nhớ nhanh: Bắc Phải – Nam Trái.'
  },
  {
    id: 'kntt_g10_mc6',
    type: 'multiple_choice',
    text: 'Vào ngày hạ chí (22/6), ở bán cầu Bắc có hiện tượng nào sau đây?',
    options: [
      'Ngày dài hơn đêm, càng về cực Bắc ngày càng dài.',
      'Đêm dài hơn ngày ở tất cả các vĩ độ.',
      'Ngày và đêm dài bằng nhau trên toàn bán cầu.',
      'Mặt Trời lên thiên đỉnh tại chí tuyến Nam.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Ngày 22/6, Mặt Trời lên thiên đỉnh tại chí tuyến Bắc (23°27′B), bán cầu Bắc ngả về phía Mặt Trời nên có ngày dài hơn đêm, từ vòng cực Bắc đến cực Bắc có ngày dài suốt 24 giờ.',
    tips: '22/6: Bắc ngả về Mặt Trời → Bắc ngày dài, đêm ngắn.'
  },
  {
    id: 'kntt_g10_mc7',
    type: 'multiple_choice',
    text: 'Theo thuyết kiến tạo mảng, các vùng bất ổn như vành đai động đất, núi lửa thường phân bố tập trung ở đâu?',
    options: [
      'Ở trung tâm các mảng kiến tạo lục địa.',
      'Ở vùng đồng bằng châu thổ rộng lớn.',
      'Ở nơi tiếp xúc giữa các mảng kiến tạo.',
      'Chỉ tập trung tại vùng cực Bắc và cực Nam.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 6: Thạch quyển, thuyết kiến tạo mảng',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Tại ranh giới tiếp xúc giữa các mảng kiến tạo (xô vào nhau hoặc tách xa nhau), hoạt động kiến tạo diễn ra mạnh mẽ gây ra động đất, núi lửa và tạo núi.',
    tips: 'Vành đai động đất, núi lửa = Nơi tiếp xúc các mảng kiến tạo.'
  },
  {
    id: 'kntt_g10_mc8',
    type: 'multiple_choice',
    text: 'Xu hướng chung của ngoại lực đối với địa hình bề mặt Trái Đất là',
    options: [
      'làm tăng tính gồ ghề, nâng cao các dãy núi trẻ.',
      'tạo ra các đứt gãy sâu và phun trào macma.',
      'tạo thành các địa lũy và địa hào quy mô lớn.',
      'phá hủy, san bằng các nơi cao và bồi tụ ở nơi trũng.'
    ],
    correctAnswerIndex: 3,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 7: Nội lực và ngoại lực',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Nội lực làm bề mặt Trái Đất gồ ghề hơn; ngược lại, ngoại lực thông qua phong hóa, bóc mòn, vận chuyển và bồi tụ có xu hướng san bằng địa hình.',
    tips: 'Nội lực → làm gồ ghề; Ngoại lực → san bằng, bồi tụ.'
  },
  {
    id: 'kntt_g10_mc9',
    type: 'multiple_choice',
    text: 'Loại gió nào sau đây thổi thường xuyên từ áp cao cận chí tuyến về áp thấp Xích đạo?',
    options: [
      'Gió Tây ôn đới.',
      'Gió Mậu dịch (Tín phong).',
      'Gió Đông cực.',
      'Gió Phơn.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Gió Mậu dịch (Tín phong) thổi quanh năm từ đai áp cao cận chí tuyến (khoảng 30°B và 30°N) về đai áp thấp Xích đạo, tính chất nhìn chung khô.',
    tips: 'Cao cận chí tuyến → Thấp Xích đạo = Mậu dịch (Tín phong); → Thấp ôn đới = Tây ôn đới.'
  },
  {
    id: 'kntt_g10_mc10',
    type: 'multiple_choice',
    text: 'Ở sườn khuất gió của dãy núi, khi không khí vượt qua đỉnh núi tràn xuống dưới sẽ có tính chất nào sau đây?',
    options: [
      'Khô và nóng (hiệu ứng Phơn).',
      'Lạnh và ẩm, gây mưa lớn quanh năm.',
      'Nhiệt độ giảm mạnh 0,6°C/100m.',
      'Độ ẩm tăng lên đạt mức bão hòa.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Ở sườn đón gió, không khí ẩm bốc lên cao lạnh đi (0,6°C/100m) gây mưa; khi vượt qua đỉnh xuống sườn khuất gió, không khí khô nén lại và nóng lên nhanh (1,0°C/100m) tạo hiệu ứng Phơn khô nóng.',
    tips: 'Đón gió: lên 100m giảm 0,6°C (mưa). Khuất gió: xuống 100m tăng 1,0°C (khô nóng - Phơn).'
  },
  {
    id: 'kntt_g10_mc11',
    type: 'multiple_choice',
    text: 'Các khu vực ven biển có dòng biển nóng đi qua thường có đặc điểm khí hậu nào sau đây?',
    options: [
      'Khô hạn, hình thành nhiều hoang mạc ven biển.',
      'Mưa nhiều, độ ẩm không khí cao và nhiệt độ ấm hơn.',
      'Nhiệt độ rất thấp, đóng băng quanh năm.',
      'Không có sự thay đổi về lượng mưa so với nội địa.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Dòng biển nóng làm tăng lượng bốc hơi nước, cung cấp ẩm cho không khí nên các vùng ven biển có dòng biển nóng chảy qua thường ấm áp và mưa nhiều; ngược lại dòng biển lạnh gây khô hạn.',
    tips: 'Dòng biển nóng → mưa nhiều; Dòng biển lạnh → khô hạn (hoang mạc ven biển).'
  },
  {
    id: 'kntt_g10_mc12',
    type: 'multiple_choice',
    text: 'Nhân tố nào sau đây quyết định trực tiếp đến chế độ nước (mùa lũ, mùa cạn) của sông ngòi ở vùng khí hậu nhiệt đới ẩm gió mùa như nước ta?',
    options: [
      'Chế độ mưa theo mùa.',
      'Băng tuyết tan vào mùa xuân.',
      'Độ dốc của lòng sông.',
      'Hoạt động của thủy triều.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 11: Thủy quyển, nước trên lục địa',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Ở miền khí hậu nóng (nhiệt đới gió mùa), nguồn cung cấp nước chủ yếu cho sông là nước mưa, nên chế độ nước sông phụ thuộc trực tiếp vào chế độ mưa theo mùa.',
    tips: 'Miền nhiệt đới → Chế độ nước sông phụ thuộc chế độ mưa.'
  },
  {
    id: 'kntt_g10_mc13',
    type: 'multiple_choice',
    text: 'Dao động thủy triều trên Trái Đất đạt biên độ lớn nhất (triều cường) khi nào?',
    options: [
      'Khi Mặt Trăng, Trái Đất và Mặt Trời tạo thành góc vuông.',
      'Vào các ngày giữa tuần trăng (không trăng phần tư).',
      'Khi Mặt Trăng, Trái Đất và Mặt Trời nằm thẳng hàng (ngày trăng tròn và không trăng).',
      'Khi gió Mậu dịch thổi mạnh nhất trong năm.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 12: Nước biển và đại dương',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Khi Mặt Trăng, Trái Đất và Mặt Trời nằm trên một đường thẳng (ngày không trăng và trăng tròn), sức hút của Mặt Trăng và Mặt Trời cộng hưởng làm dao động thủy triều lớn nhất (triều cường).',
    tips: 'Thẳng hàng (trăng tròn / không trăng) → Triều cường; Vuông góc → Triều kém.'
  },
  {
    id: 'kntt_g10_mc14',
    type: 'multiple_choice',
    text: 'Sự hình thành các vòng đai đất và thảm thực vật thay đổi theo độ cao ở miền núi là biểu hiện của quy luật nào sau đây?',
    options: [
      'Quy luật địa đới.',
      'Quy luật đai cao (phi địa đới).',
      'Quy luật địa ô (theo kinh độ).',
      'Quy luật nhịp điệu theo mùa.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 18: Quy luật địa đới và quy luật phi địa đới',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Quy luật đai cao là sự thay đổi có quy luật của các thành phần tự nhiên và cảnh quan theo độ cao địa hình (nguyên nhân do nhiệt độ giảm theo độ cao cùng sự thay đổi độ ẩm, lượng mưa).',
    tips: 'Thay đổi theo vĩ độ → Địa đới; Theo độ cao → Đai cao; Theo kinh độ (gần/xa biển) → Địa ô.'
  },
  {
    id: 'kntt_g10_mc15',
    type: 'multiple_choice',
    text: 'Nguyên nhân chủ yếu tạo nên quy luật địa đới của vỏ địa lí trên Trái Đất là do',
    options: [
      'sự phân bố lục địa và đại dương không đều.',
      'tác động của các dãy núi cao chạy theo hướng kinh tuyến.',
      'dạng hình cầu của Trái Đất làm góc chiếu của tia sáng Mặt Trời giảm dần từ Xích đạo về hai cực.',
      'hoạt động kiến tạo mảng và nội lực.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 18: Quy luật địa đới và quy luật phi địa đới',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Do Trái Đất có dạng hình cầu nên góc nhập xạ (góc chiếu sáng của Mặt Trời) giảm dần từ Xích đạo về hai cực → lượng bức xạ Mặt Trời thay đổi theo vĩ độ, tạo nên quy luật địa đới.',
    tips: 'Nguyên nhân quy luật địa đới = Hình cầu Trái Đất → Bức xạ Mặt Trời giảm từ Xích đạo về cực.'
  },
  {
    id: 'kntt_g10_mc16',
    type: 'multiple_choice',
    text: 'Phát biểu nào sau đây thể hiện đúng quy luật thống nhất và hoàn chỉnh của vỏ địa lí?',
    options: [
      'Mỗi thành phần tự nhiên tồn tại và phát triển hoàn toàn độc lập nhau.',
      'Chỉ có khí hậu tác động đến sinh vật mà không có chiều ngược lại.',
      'Phá rừng đầu nguồn chỉ ảnh hưởng đến sinh vật, không làm thay đổi chế độ nước sông.',
      'Khi một thành phần tự nhiên thay đổi sẽ kéo theo sự thay đổi của các thành phần khác và toàn bộ lãnh thổ.'
    ],
    correctAnswerIndex: 3,
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 17: Vỏ địa lí, quy luật thống nhất và hoàn chỉnh của vỏ địa lí',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Trong vỏ địa lí, các thành phần (khí hậu, nước, địa hình, đất, sinh vật) luôn tác động qua lại mật thiết; một thành phần biến đổi sẽ kéo theo sự biến đổi của toàn hệ thống.',
    tips: 'Thống nhất & hoàn chỉnh = Một thành phần đổi → các thành phần khác đổi theo.'
  },
  {
    id: 'kntt_g10_mc17',
    type: 'multiple_choice',
    text: 'Động lực quyết định trực tiếp đến quy mô và sự tăng giảm dân số trên phạm vi toàn thế giới là',
    options: [
      'gia tăng dân số tự nhiên (chênh lệch giữa tỉ suất sinh và tỉ suất tử).',
      'gia tăng dân số cơ học (xuất cư và nhập cư).',
      'tỉ lệ dân thành thị tăng nhanh.',
      'cơ cấu dân số theo giới tính.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 19: Quy mô dân số, gia tăng dân số và cơ cấu dân số',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Trên quy mô toàn thế giới, tổng số người xuất cư bằng tổng số người nhập cư (gia tăng cơ học = 0), nên gia tăng tự nhiên là động lực duy nhất làm thay đổi quy mô dân số thế giới.',
    tips: 'Toàn thế giới → chỉ có gia tăng tự nhiên quyết định.'
  },
  {
    id: 'kntt_g10_mc18',
    type: 'multiple_choice',
    text: 'Nhân tố nào sau đây có tính quyết định đến sự phân bố dân cư không đều giữa các khu vực trên thế giới hiện nay?',
    options: [
      'Khí hậu và nguồn nước.',
      'Trình độ phát triển của lực lượng sản xuất và tính chất của nền kinh tế.',
      'Địa hình và độ phì nhiêu của đất.',
      'Lịch sử khai thác lãnh thổ.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 20: Phân bố dân cư và đô thị hóa',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Các nhân tố tự nhiên tạo điều kiện thuận lợi hay khó khăn, nhưng nhân tố kinh tế - xã hội (trình độ phát triển lực lượng sản xuất, tính chất nền kinh tế) mới đóng vai trò QUYẾT ĐỊNH đến phân bố dân cư.',
    tips: 'Quyết định phân bố dân cư = Kinh tế - xã hội (trình độ phát triển lực lượng sản xuất).'
  },
  {
    id: 'kntt_g10_mc19',
    type: 'multiple_choice',
    text: 'Chỉ tiêu Tổng sản phẩm trong nước (GDP) được hiểu là tổng giá trị của tất cả hàng hóa và dịch vụ cuối cùng được sản xuất ra',
    options: [
      'bởi công dân của quốc gia đó ở cả trong và ngoài nước trong một năm.',
      'trên phạm vi lãnh thổ của một quốc gia trong một khoảng thời gian nhất định (thường là 1 năm).',
      'riêng trong ngành công nghiệp và xây dựng trong một năm.',
      'chỉ từ hoạt động xuất nhập khẩu hàng hóa trong một năm.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 22: Cơ cấu kinh tế, tổng sản phẩm trong nước và tổng thu nhập quốc gia',
    cognitiveLevel: 'Nhận biết',
    explanation: 'GDP tính theo lãnh thổ quốc gia (kể cả doanh nghiệp nước ngoài hoạt động trong nước). GNI (Tổng thu nhập quốc gia) = GDP + chênh lệch thu nhập từ nước ngoài.',
    tips: 'GDP = trong lãnh thổ; GNI = thu nhập của công dân quốc gia.'
  },
  {
    id: 'kntt_g10_mc20',
    type: 'multiple_choice',
    text: 'Đặc điểm nào sau đây là đặc thù cơ bản nhất của sản xuất nông nghiệp so với sản xuất công nghiệp?',
    options: [
      'Sản xuất tập trung trong không gian hẹp và ít phụ thuộc vào tự nhiên.',
      'Có thể sản xuất đồng loạt quanh năm không có tính mùa vụ.',
      'Đối tượng lao động là sinh vật, phụ thuộc chặt chẽ vào đất trồng và có tính mùa vụ.',
      'Không cần sử dụng tài nguyên đất và nguồn nước.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 23: Vai trò, đặc điểm, các nhân tố ảnh hưởng tới phát triển và phân bố nông nghiệp, lâm nghiệp, thuỷ sản',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Đất trồng là tư liệu sản xuất chủ yếu, đối tượng lao động là cây trồng và vật nuôi (sinh vật sống), nên sản xuất nông nghiệp phụ thuộc mạnh vào điều kiện tự nhiên và có tính mùa vụ rõ rệt.',
    tips: 'Nông nghiệp: Đất trồng + Sinh vật sống → phụ thuộc tự nhiên & có tính mùa vụ.'
  },
  {
    id: 'kntt_g10_mc21',
    type: 'multiple_choice',
    text: 'Trong các nhân tố ảnh hưởng đến sự phân bố ngành công nghiệp, nhân tố nào có vai trò quan trọng quyết định việc lựa chọn vị trí xây dựng các cơ sở sản xuất?',
    options: [
      'Vị trí địa lí và các nhân tố kinh tế - xã hội (thị trường, lao động, hạ tầng, vốn).',
      'Chỉ phụ thuộc duy nhất vào khí hậu địa phương.',
      'Chỉ phụ thuộc vào độ phì nhiêu của đất trồng.',
      'Phụ thuộc hoàn toàn vào lượng mưa trung bình năm.'
    ],
    correctAnswerIndex: 0,
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 28: Vai trò, đặc điểm, cơ cấu ngành công nghiệp, các nhân tố ảnh hưởng tới sự phát triển và phân bố công nghiệp',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Công nghiệp ít phụ thuộc vào điều kiện tự nhiên hơn nông nghiệp; các nhân tố vị trí địa lí và kinh tế - xã hội (thị trường, khoa học công nghệ, lao động, giao thông, chính sách) giữ vai trò quyết định.',
    tips: 'Phân bố công nghiệp quyết định bởi: Vị trí địa lí + Kinh tế - xã hội.'
  },
  {
    id: 'kntt_g10_mc22',
    type: 'multiple_choice',
    text: 'Hình thức tổ chức lãnh thổ công nghiệp nào sau đây có ranh giới rõ ràng, chuyên sản xuất công nghiệp và thực hiện dịch vụ cho sản xuất công nghiệp, không có dân cư sinh sống bên trong?',
    options: [
      'Điểm công nghiệp.',
      'Trung tâm công nghiệp.',
      'Vùng công nghiệp.',
      'Khu công nghiệp.'
    ],
    correctAnswerIndex: 3,
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 30: Tổ chức lãnh thổ công nghiệp',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Khu công nghiệp là khu vực có ranh giới địa lí xác định, tập trung các xí nghiệp công nghiệp dùng chung hạ tầng, sản xuất hàng hóa và không có dân cư sinh sống.',
    tips: 'Khu công nghiệp = Ranh giới rõ, dùng chung hạ tầng, KHÔNG có dân cư sinh sống.'
  },
  {
    id: 'kntt_g10_mc23',
    type: 'multiple_choice',
    text: 'Ưu điểm nổi bật nhất của ngành giao thông vận tải đường biển trên thế giới hiện nay là',
    options: [
      'tốc độ vận chuyển nhanh nhất trong tất cả các loại hình.',
      'khối lượng vận chuyển rất lớn, đi được quãng đường dài và giá thành rẻ.',
      'có thể giao hàng tận cửa ở mọi vùng núi cao nội địa.',
      'hoàn toàn không chịu ảnh hưởng của thời tiết, bão biển.'
    ],
    correctAnswerIndex: 1,
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 34: Địa lí ngành giao thông vận tải',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Đường biển đảm nhận phần lớn khối lượng luân chuyển hàng hóa thương mại quốc tế nhờ sức chở cực lớn, đi xa và chi phí vận tải thấp.',
    tips: 'Đường biển: chở siêu nặng, đi xa, giá rẻ (nhưng tốc độ chậm).'
  },
  {
    id: 'kntt_g10_mc24',
    type: 'multiple_choice',
    text: 'Phát triển bền vững là sự phát triển đáp ứng được nhu cầu của thế hệ hiện tại nhưng',
    options: [
      'khai thác tối đa toàn bộ tài nguyên khoáng sản không tái tạo.',
      'chỉ ưu tiên tốc độ tăng trưởng GDP bằng mọi giá.',
      'không làm tổn hại đến khả năng đáp ứng nhu cầu của các thế hệ tương lai.',
      'ngừng hoàn toàn mọi hoạt động sản xuất công nghiệp.'
    ],
    correctAnswerIndex: 2,
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 40: Phát triển bền vững và tăng trưởng xanh',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Phát triển bền vững kết hợp hài hòa 3 trụ cột: tăng trưởng kinh tế, công bằng xã hội và bảo vệ môi trường, đảm bảo tài nguyên cho các thế hệ tương lai.',
    tips: 'Phát triển bền vững = Kinh tế + Xã hội + Môi trường hài hòa.'
  },

  // ===================== PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (6 câu × 4 ý) =====================
  {
    id: 'kntt_g10_tf1',
    type: 'true_false',
    text: 'Cho thông tin về chuyển động của Trái Đất: "Trái Đất vừa tự quay quanh trục nghiêng 66°33′ theo hướng từ Tây sang Đông, vừa chuyển động quanh Mặt Trời theo quỹ đạo hình elip gần tròn." Hãy xác định các nhận định sau là Đúng hay Sai:',
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Trái Đất tự quay từ Tây sang Đông nên phía Đông thấy Mặt Trời trước (giờ sớm hơn). Bề mặt Trái Đất chia thành 24 múi giờ (mỗi múi 15° kinh tuyến). Các mùa ở hai bán cầu trái ngược nhau. Tại Xích đạo quanh năm có ngày và đêm dài bằng nhau (12 giờ).',
    tips: 'Tây → Đông nên Đông giờ sớm hơn Tây. Xích đạo quanh năm ngày = đêm = 12 giờ.',
    statements: [
      { id: 'kntt_g10_tf1_a', text: 'a) Vì Trái Đất tự quay từ Tây sang Đông nên các địa điểm ở phía Đông luôn có giờ sớm hơn các địa điểm ở phía Tây.', isTrue: true },
      { id: 'kntt_g10_tf1_b', text: 'b) Bề mặt Trái Đất được chia thành 24 múi giờ, mỗi múi giờ rộng 15° kinh tuyến.', isTrue: true },
      { id: 'kntt_g10_tf1_c', text: 'c) Khi bán cầu Bắc đang là mùa nóng (mùa hạ) thì bán cầu Nam cũng đang là mùa nóng.', isTrue: false },
      { id: 'kntt_g10_tf1_d', text: 'd) Tại đường Xích đạo, quanh năm có thời gian ngày và đêm dài bằng nhau.', isTrue: true }
    ]
  },
  {
    id: 'kntt_g10_tf2',
    type: 'true_false',
    text: 'Cho thông tin về khí quyển và các yếu tố khí hậu: "Nhiệt độ không khí và lượng mưa trên Trái Đất phân bố rất khác nhau theo vĩ độ, độ cao địa hình, vị trí gần hay xa biển và dòng biển." Xác định tính Đúng/Sai của các nhận định sau:',
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Trong tầng đối lưu, lên cao 100m nhiệt độ giảm trung bình 0,6°C. Vùng áp cao (như cận chí tuyến) có không khí giáng xuống nên mưa ít; vùng áp thấp (Xích đạo, ôn đới) có không khí bốc lên nên mưa nhiều. Ven biển có biên độ nhiệt nhỏ hơn sâu trong lục địa.',
    tips: 'Áp thấp → mưa nhiều; Áp cao → mưa ít. Gần biển → biên độ nhiệt nhỏ.',
    statements: [
      { id: 'kntt_g10_tf2_a', text: 'a) Trong tầng đối lưu, càng lên cao nhiệt độ không khí càng giảm, trung bình lên cao 100 m giảm 0,6°C.', isTrue: true },
      { id: 'kntt_g10_tf2_b', text: 'b) Các khu vực có khí áp cao thường có lượng mưa rất lớn do không khí bốc lên mạnh.', isTrue: false },
      { id: 'kntt_g10_tf2_c', text: 'c) Vùng Xích đạo có lượng mưa trung bình năm lớn nhất trên Trái Đất.', isTrue: true },
      { id: 'kntt_g10_tf2_d', text: 'd) Càng vào sâu trong lục địa, biên độ nhiệt năm của không khí càng tăng so với vùng ven biển.', isTrue: true }
    ]
  },
  {
    id: 'kntt_g10_tf3',
    type: 'true_false',
    text: 'Cho thông tin về thủy quyển và nước biển, đại dương: "Thủy quyển bao gồm nước trong các biển, đại dương, nước trên lục địa và hơi nước trong khí quyển." Xét các nhận định sau:',
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 12: Nước biển và đại dương',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Nước mặn ở biển và đại dương chiếm khoảng 97,5% tổng lượng nước của thủy quyển (nước ngọt chỉ khoảng 2,5%). Độ muối cao nhất ở vùng chí tuyến (bốc hơi lớn, mưa ít). Sóng thần chủ yếu do động đất/núi lửa ngầm dưới đáy biển. Dòng biển nóng và lạnh gặp nhau tạo ngư trường lớn.',
    tips: 'Độ muối cao nhất ở vùng chí tuyến (không phải Xích đạo vì Xích đạo mưa nhiều).',
    statements: [
      { id: 'kntt_g10_tf3_a', text: 'a) Nước ngọt trên lục địa chiếm hơn 90% tổng trữ lượng nước của thủy quyển.', isTrue: false },
      { id: 'kntt_g10_tf3_b', text: 'b) Độ muối trung bình của nước biển và đại dương cao nhất ở vùng chí tuyến do độ bốc hơi lớn và lượng mưa ít.', isTrue: true },
      { id: 'kntt_g10_tf3_c', text: 'c) Nơi gặp gỡ giữa các dòng biển nóng và dòng biển lạnh thường hình thành các ngư trường đánh bắt hải sản lớn.', isTrue: true },
      { id: 'kntt_g10_tf3_d', text: 'd) Nguyên nhân chủ yếu gây ra sóng thần là do hoạt động của gió mùa trên mặt biển.', isTrue: false }
    ]
  },
  {
    id: 'kntt_g10_tf4',
    type: 'true_false',
    text: 'Cho thông tin về các quy luật của vỏ địa lí: "Trên bề mặt Trái Đất, các quy luật địa đới và quy luật phi địa đới luôn diễn ra đồng thời và tương tác với nhau, tạo nên sự đa dạng của tự nhiên." Xét các nhận định sau:',
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 18: Quy luật địa đới và quy luật phi địa đới',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Quy luật địa đới do nguồn năng lượng bức xạ Mặt Trời thay đổi theo vĩ độ. Quy luật phi địa đới (đai cao và địa ô) do nguồn năng lượng bên trong Trái Đất tạo ra địa hình và phân bố lục địa - đại dương. Ở vùng núi cao có đủ cả hai quy luật tác động.',
    tips: 'Địa đới = Năng lượng Mặt Trời; Phi địa đới = Năng lượng bên trong Trái Đất.',
    statements: [
      { id: 'kntt_g10_tf4_a', text: 'a) Sự phân bố các đới khí hậu, các nhóm đất và thảm thực vật từ Xích đạo về hai cực là biểu hiện của quy luật địa đới.', isTrue: true },
      { id: 'kntt_g10_tf4_b', text: 'b) Quy luật địa ô thể hiện sự thay đổi các thảm thực vật từ bờ biển vào sâu trong lục địa theo kinh độ.', isTrue: true },
      { id: 'kntt_g10_tf4_c', text: 'c) Nguyên nhân tạo nên quy luật phi địa đới là do Trái Đất hình cầu làm góc nhập xạ giảm về hai cực.', isTrue: false },
      { id: 'kntt_g10_tf4_d', text: 'd) Ở miền núi cao, thiên nhiên chỉ chịu tác động của quy luật đai cao mà không chịu ảnh hưởng của quy luật địa đới.', isTrue: false }
    ]
  },
  {
    id: 'kntt_g10_tf5',
    type: 'true_false',
    text: 'Cho thông tin về dân cư và đô thị hóa thế giới: "Dân số thế giới hiện đã vượt mốc 8 tỉ người, quá trình đô thị hóa diễn ra mạnh mẽ nhưng có sự khác biệt rõ rệt giữa nhóm nước phát triển và đang phát triển." Xét các nhận định sau:',
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 20: Phân bố dân cư và đô thị hóa',
    cognitiveLevel: 'Thông hiểu',
    explanation: 'Nhóm nước phát triển có tỉ lệ dân thành thị cao nhưng tốc độ tăng dân thành thị hiện nay chậm lại; nhóm nước đang phát triển có tốc độ đô thị hóa rất nhanh. Đô thị hóa góp phần chuyển dịch cơ cấu kinh tế nhưng nếu vượt quá khả năng hạ tầng sẽ gây ùn tắc, ô nhiễm.',
    tips: 'Nước phát triển: tỉ lệ dân thành thị cao, tốc độ chậm; Đang phát triển: tốc độ nhanh.',
    statements: [
      { id: 'kntt_g10_tf5_a', text: 'a) Dân cư thế giới phân bố rất đồng đều giữa các châu lục và các khu vực khí hậu.', isTrue: false },
      { id: 'kntt_g10_tf5_b', text: 'b) Nhóm nước phát triển có tỉ lệ dân thành thị cao hơn nhưng tốc độ đô thị hóa hiện nay chậm hơn nhóm nước đang phát triển.', isTrue: true },
      { id: 'kntt_g10_tf5_c', text: 'c) Đô thị hóa góp phần đẩy nhanh chuyển dịch cơ cấu kinh tế theo hướng công nghiệp và dịch vụ.', isTrue: true },
      { id: 'kntt_g10_tf5_d', text: 'd) Quá trình đô thị hóa tự phát không gây ra bất kì sức ép nào đối với môi trường và hạ tầng xã hội.', isTrue: false }
    ]
  },
  {
    id: 'kntt_g10_tf6',
    type: 'true_false',
    text: 'Cho thông tin về định hướng phát triển công nghiệp và tăng trưởng xanh: "Trước thách thức biến đổi khí hậu và cạn kiệt nhiên liệu hóa thạch, nhiều quốc gia đang đẩy mạnh phát triển năng lượng tái tạo và kinh tế tuần hoàn." Xét các nhận định sau:',
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 31: Tác động của công nghiệp đối với môi trường, phát triển năng lượng tái tạo, định hướng phát triển công nghiệp trong tương lai',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Điện mặt trời, điện gió, thủy điện, sinh khối là năng lượng tái tạo giúp giảm phát thải khí nhà kính. Than đá và dầu mỏ là nhiên liệu hóa thạch không tái tạo. Tăng trưởng xanh hướng đến sử dụng hiệu quả tài nguyên, giảm phát thải carbon.',
    tips: 'Năng lượng tái tạo = Mặt trời, gió, địa nhiệt, sinh khối, sóng biển.',
    statements: [
      { id: 'kntt_g10_tf6_a', text: 'a) Năng lượng mặt trời, năng lượng gió và địa nhiệt thuộc nhóm nguồn năng lượng tái tạo.', isTrue: true },
      { id: 'kntt_g10_tf6_b', text: 'b) Việc sử dụng quá mức than đá và dầu mỏ là nguyên nhân lớn làm gia tăng phát thải khí nhà kính.', isTrue: true },
      { id: 'kntt_g10_tf6_c', text: 'c) Tăng trưởng xanh đồng nghĩa với việc giảm tốc độ phát triển kinh tế để đóng cửa toàn bộ ngành công nghiệp.', isTrue: false },
      { id: 'kntt_g10_tf6_d', text: 'd) Ứng dụng công nghệ cao, tự động hóa và sản xuất sạch là xu hướng phát triển công nghiệp hiện đại.', isTrue: true }
    ]
  },

  // ===================== PHẦN III: TRẮC NGHIỆM TRẢ LỜI NGẮN (6 câu) =====================
  {
    id: 'kntt_g10_sa1',
    type: 'short_answer',
    text: 'Khi ở Hà Nội (múi giờ số +7) là 15 giờ ngày 10/5, thì cùng lúc đó ở Tô-ky-ô (Nhật Bản, múi giờ số +9) là mấy giờ cùng ngày?',
    correctAnswer: '17',
    unit: 'giờ',
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Tô-ky-ô (+9) nằm ở phía Đông của Hà Nội (+7), chênh lệch 9 - 7 = 2 múi giờ → giờ ở Tô-ky-ô = 15 + 2 = 17 giờ.',
    tips: 'Đi về phía Đông cộng giờ, đi về phía Tây trừ giờ: 15 + (9 - 7) = 17 giờ.'
  },
  {
    id: 'kntt_g10_sa2',
    type: 'short_answer',
    text: 'Tại chân núi ở độ cao 200 m (sườn đón gió ẩm), nhiệt độ không khí đo được là 28°C. Biết lên cao 100 m nhiệt độ giảm 0,6°C, hãy tính nhiệt độ không khí tại đỉnh núi cao 2 200 m (đơn vị: °C).',
    correctAnswer: '16',
    unit: '°C',
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Chênh lệch độ cao = 2 200 - 200 = 2 000 m. Mức giảm nhiệt độ = (2 000 / 100) × 0,6 = 12°C. Nhiệt độ tại đỉnh núi = 28 - 12 = 16°C.',
    tips: 'Δh = 2 000 m → giảm 20 × 0,6 = 12°C → 28 - 12 = 16°C.'
  },
  {
    id: 'kntt_g10_sa3',
    type: 'short_answer',
    text: 'Một trạm khí tượng có nhiệt độ trung bình tháng cao nhất là 29,4°C và nhiệt độ trung bình tháng thấp nhất là 16,6°C. Hãy tính biên độ nhiệt năm của trạm khí tượng đó (đơn vị: °C, làm tròn đến 1 chữ số thập phân).',
    correctAnswer: '12,8',
    unit: '°C',
    topic: 'Địa lí 10: Bản đồ & Tự nhiên',
    lesson: 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Biên độ nhiệt năm = Nhiệt độ tháng cao nhất - Nhiệt độ tháng thấp nhất = 29,4 - 16,6 = 12,8°C.',
    tips: 'Biên độ nhiệt năm = T_max - T_min = 29,4 - 16,6 = 12,8°C.'
  },
  {
    id: 'kntt_g10_sa4',
    type: 'short_answer',
    text: 'Một quốc gia có tỉ suất sinh thô là 18,5‰ và tỉ suất tử thô là 6,5‰. Hãy tính tỉ suất gia tăng dân số tự nhiên của quốc gia đó theo đơn vị phần trăm (%, làm tròn đến 1 chữ số thập phân).',
    correctAnswer: '1,2',
    unit: '%',
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 19: Quy mô dân số, gia tăng dân số và cơ cấu dân số',
    cognitiveLevel: 'Vận dụng',
    explanation: 'Tỉ suất gia tăng tự nhiên = (18,5 - 6,5) / 10 = 12 / 10 = 1,2% (lưu ý đổi từ ‰ sang % phải chia cho 10).',
    tips: 'Tg (%) = (S‰ - T‰) / 10 = (18,5 - 6,5) / 10 = 1,2%.'
  },
  {
    id: 'kntt_g10_sa5',
    type: 'short_answer',
    text: 'Một vùng lãnh thổ có diện tích 25 000 km² và số dân là 8 750 000 người. Hãy tính mật độ dân số của vùng đó (đơn vị: người/km²).',
    correctAnswer: '350',
    unit: 'người/km²',
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 20: Phân bố dân cư và đô thị hóa',
    cognitiveLevel: 'Nhận biết',
    explanation: 'Mật độ dân số = Số dân / Diện tích = 8 750 000 / 25 000 = 350 người/km².',
    tips: 'Mật độ dân số = Dân số (người) / Diện tích (km²).'
  },
  {
    id: 'kntt_g10_sa6',
    type: 'short_answer',
    text: 'Năm 2024, một quốc gia có tổng sản phẩm trong nước (GDP) đạt 450 tỉ USD và quy mô dân số là 100 triệu người. Hãy tính GDP bình quân đầu người của quốc gia đó (đơn vị: USD/người).',
    correctAnswer: '4500',
    unit: 'USD/người',
    topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững',
    lesson: 'Địa 10 - Bài 22: Cơ cấu kinh tế, tổng sản phẩm trong nước và tổng thu nhập quốc gia',
    cognitiveLevel: 'Vận dụng',
    explanation: 'GDP bình quân đầu người = (450 × 10⁹ USD) / (100 × 10⁶ người) = 450 000 / 100 = 4 500 USD/người.',
    tips: 'Đổi cùng đơn vị: (450 × 1 000 triệu USD) / 100 triệu người = 4 500 USD/người.'
  }
];
