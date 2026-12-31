import { Question } from '../types';

/**
 * Ngân hàng 146 câu hỏi Địa lí tự nhiên lớp 12 (Bài 1, Bài 2, Bài 3, Bài 5 & Thiên tai)
 * Chuẩn CT GDPT 2018 - SGK Kết nối tri thức với cuộc sống
 * Đầy đủ 3 dạng thức: Trắc nghiệm khách quan (Phần I), Đúng/Sai (Phần II), Trả lời ngắn (Phần III)
 * Kèm đáp án chuẩn và lời giải chi tiết thẩm định TTCM.
 */
export const naturalGeographyQuestions: Question[] = [
  {
    "id": "kntt_b1_mc_1",
    "type": "multiple_choice",
    "text": "Lãnh hải của nước ta là",
    "options": [
      "vùng biển có chiều rộng 200 hải lí tính từ đường cơ sở.",
      "vùng nước tiếp giáp với đất liền, ở phía trong đường cơ sở.",
      "vùng biển rộng 12 hải lí tính từ đường cơ sở ra phía biển.",
      "vùng biển rộng 24 hải lí tính từ đường cơ sở."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Lãnh hải là vùng biển có chiều rộng 12 hải lí tính từ đường cơ sở ra phía biển.",
    "tips": "Đáp án C: vùng biển rộng 12 hải lí tính từ đường cơ sở ra phía biển."
  },
  {
    "id": "kntt_b1_mc_2",
    "type": "multiple_choice",
    "text": "Vị trí nước ta nằm ở",
    "options": [
      "vùng ôn đới lục địa.",
      "phía đông của Lào.",
      "nội chí tuyến bán cầu Nam.",
      "trung tâm của lục địa châu Á."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Việt Nam nằm ở phía đông của Lào, thuộc rìa phía đông bán đảo Đông Dương.",
    "tips": "Đáp án B: phía đông của Lào."
  },
  {
    "id": "kntt_b1_mc_3",
    "type": "multiple_choice",
    "text": "Vùng đất của nước ta",
    "options": [
      "lớn hơn vùng biển nhiều lần.",
      "thu hẹp theo chiều bắc - nam.",
      "chỉ giáp biển về phía đông.",
      "gồm phần đất liền và hải đảo."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Vùng đất gồm phần đất liền và các đảo, quần đảo thuộc chủ quyền Việt Nam.",
    "tips": "Đáp án D: gồm phần đất liền và hải đảo."
  },
  {
    "id": "kntt_b1_mc_4",
    "type": "multiple_choice",
    "text": "Đường biên giới quốc gia trên biển nằm giữa hai bộ phận vùng biển nào sau đây ở nước ta?",
    "options": [
      "Vùng tiếp giáp lãnh hải và thềm lục địa.",
      "Nội thủy và vùng tiếp giáp lãnh hải.",
      "Lãnh hải và vùng tiếp giáp lãnh hải.",
      "Vùng đặc quyền kinh tế và nội thủy."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Biên giới quốc gia trên biển là ranh giới ngoài của lãnh hải; phía ngoài tiếp giáp là vùng tiếp giáp lãnh hải.",
    "tips": "Đáp án C: Lãnh hải và vùng tiếp giáp lãnh hải."
  },
  {
    "id": "kntt_b1_mc_5",
    "type": "multiple_choice",
    "text": "Đặc khu nào sau đây của nước ta có vị trí cách xa đất liền nhất?",
    "options": [
      "Hoàng Sa.",
      "Phú Quốc.",
      "Phú Quý.",
      "Trường Sa."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Đặc khu Trường Sa nằm xa đất liền nhất trong các phương án.",
    "tips": "Đáp án D: Trường Sa."
  },
  {
    "id": "kntt_b1_mc_6",
    "type": "multiple_choice",
    "text": "Nước ta có vị trí nằm",
    "options": [
      "chủ yếu ở trong vùng khí hậu ôn đới.",
      "giáp với phía đông Thái Bình Dương.",
      "tiếp giáp với Thái Lan trên đất liền.",
      "trong vùng nội chí tuyến bán cầu Bắc."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Toàn bộ phần đất liền nước ta nằm trong vùng nội chí tuyến bán cầu Bắc.",
    "tips": "Đáp án D: trong vùng nội chí tuyến bán cầu Bắc."
  },
  {
    "id": "kntt_b1_mc_7",
    "type": "multiple_choice",
    "text": "Nước ta có đường biên giới trên đất liền với",
    "options": [
      "Cam-pu-chia.",
      "In-đô-nê-xi-a.",
      "Mi-an-ma.",
      "Xin-ga-po."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Việt Nam có biên giới đất liền với Trung Quốc, Lào và Cam-pu-chia; trong các phương án chỉ Cam-pu-chia đúng.",
    "tips": "Đáp án A: Cam-pu-chia."
  },
  {
    "id": "kntt_b1_mc_8",
    "type": "multiple_choice",
    "text": "Phần lớn lãnh thổ Việt Nam nằm trong múi giờ số mấy?",
    "options": [
      "5.",
      "8.",
      "7.",
      "6."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Phần lớn lãnh thổ Việt Nam sử dụng múi giờ số 7, tương ứng UTC+7.",
    "tips": "Đáp án C: 7."
  },
  {
    "id": "kntt_b1_mc_9",
    "type": "multiple_choice",
    "text": "Điểm cực Tây trên đất liền nước ta thuộc tỉnh",
    "options": [
      "Tuyên Quang.",
      "Điện Biên.",
      "Cà Mau.",
      "Khánh Hòa."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Điểm cực Tây phần đất liền thuộc khu vực A Pa Chải, tỉnh Điện Biên.",
    "tips": "Đáp án B: Điện Biên."
  },
  {
    "id": "kntt_b1_mc_10",
    "type": "multiple_choice",
    "text": "Vị trí địa lí nước ta",
    "options": [
      "toàn bộ nằm trong vùng cận xích đạo.",
      "có tất cả các phía đều giáp Biển Đông.",
      "hoàn toàn nằm ở vùng nội chí tuyến.",
      "nằm trọn vẹn trong vành đai ôn hòa."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Phần đất liền Việt Nam nằm hoàn toàn phía nam chí tuyến Bắc nên thuộc vùng nội chí tuyến.",
    "tips": "Đáp án C: hoàn toàn nằm ở vùng nội chí tuyến."
  },
  {
    "id": "kntt_b1_mc_11",
    "type": "multiple_choice",
    "text": "Lãnh thổ toàn vẹn của nước ta bao gồm",
    "options": [
      "vùng biển, vùng trời và quần đảo.",
      "phần đất liền, hải đảo và vùng trời.",
      "vùng đất, vùng biển và vùng trời.",
      "đất liền, vùng biển và các hải đảo."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Lãnh thổ quốc gia toàn vẹn gồm vùng đất, vùng biển và vùng trời.",
    "tips": "Đáp án C: vùng đất, vùng biển và vùng trời."
  },
  {
    "id": "kntt_b1_mc_12",
    "type": "multiple_choice",
    "text": "Vì sao vị trí địa lí và phạm vi lãnh thổ làm cho thiên nhiên nước ta mang tính chất nhiệt đới ẩm gió mùa?",
    "options": [
      "Vì có diện tích lãnh thổ rộng lớn.",
      "Vì nằm trong vùng nội chí tuyến và chịu ảnh hưởng gió mùa châu Á.",
      "Vì tiếp giáp với nhiều quốc gia trong khu vực.",
      "Vì lãnh thổ nước ta kéo dài từ Bắc xuống Nam."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Vị trí nội chí tuyến tạo nền nhiệt cao; vị trí trong khu vực gió mùa châu Á và giáp Biển Đông làm tăng tính ẩm và tính mùa.",
    "tips": "Đáp án B: Vì nằm trong vùng nội chí tuyến và chịu ảnh hưởng gió mùa châu Á."
  },
  {
    "id": "kntt_b1_mc_13",
    "type": "multiple_choice",
    "text": "Thành phố nào sau đây ở nước ta không giáp biển?",
    "options": [
      "Hà Nội.",
      "Hải Phòng.",
      "Cần Thơ.",
      "Đà Nẵng."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Theo đơn vị hành chính hiện hành, Hà Nội không giáp Biển Đông; Cần Thơ sau sắp xếp 2025 có giáp Biển Đông.",
    "tips": "Đáp án A: Hà Nội."
  },
  {
    "id": "kntt_b1_mc_14",
    "type": "multiple_choice",
    "text": "Bộ phận nào sau đây thuộc vùng biển nước ta nằm giữa đường cơ sở và đường biên giới quốc gia trên biển?",
    "options": [
      "Lãnh hải.",
      "Vùng tiếp giáp lãnh hải.",
      "Nội thủy.",
      "Vùng thềm lục địa."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Vùng giữa đường cơ sở và đường biên giới quốc gia trên biển là lãnh hải.",
    "tips": "Đáp án A: Lãnh hải."
  },
  {
    "id": "kntt_b1_mc_15",
    "type": "multiple_choice",
    "text": "Điểm cực Bắc trên đất liền của nước ta thuộc tỉnh nào?",
    "options": [
      "Tuyên Quang.",
      "Sơn La.",
      "Thanh Hóa.",
      "Cà Mau."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Sau sắp xếp cấp tỉnh năm 2025, Hà Giang hợp nhất với Tuyên Quang; khu vực cực Bắc thuộc tỉnh Tuyên Quang mới.",
    "tips": "Đáp án A: Tuyên Quang."
  },
  {
    "id": "kntt_b1_mc_16",
    "type": "multiple_choice",
    "text": "Vị trí địa lí nước ta",
    "options": [
      "thuộc khu vực Đông Nam Á hải đảo.",
      "nằm trong vùng hoạt động của gió Mậu dịch.",
      "nằm ở phía đông Thái Bình Dương.",
      "là một bộ phận của bán đảo Tiểu Á."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Nước ta nằm trong phạm vi hoạt động của Tín phong (gió Mậu dịch) bán cầu Bắc.",
    "tips": "Đáp án B: nằm trong vùng hoạt động của gió Mậu dịch."
  },
  {
    "id": "kntt_b1_mc_17",
    "type": "multiple_choice",
    "text": "Toàn vẹn lãnh thổ của nước ta bao gồm",
    "options": [
      "phần đất liền, hải đảo và vùng trời.",
      "vùng biển, vùng trời và quần đảo.",
      "vùng đất, vùng biển và vùng trời.",
      "đất liền, vùng biển và các hải đảo."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Khái niệm đầy đủ về lãnh thổ toàn vẹn là vùng đất, vùng biển và vùng trời.",
    "tips": "Đáp án C: vùng đất, vùng biển và vùng trời."
  },
  {
    "id": "kntt_b1_mc_18",
    "type": "multiple_choice",
    "text": "Lãnh thổ nước ta",
    "options": [
      "nằm ở khu vực ngoại chí tuyến.",
      "chỉ tiếp giáp các nước trong lục địa.",
      "trải rộng theo chiều từ tây sang đông.",
      "có các loại gió hoạt động theo mùa."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Nước ta thuộc khu vực gió mùa châu Á nên có các hệ thống gió hoạt động theo mùa.",
    "tips": "Đáp án D: có các loại gió hoạt động theo mùa."
  },
  {
    "id": "kntt_b1_mc_19",
    "type": "multiple_choice",
    "text": "Nước ta có vị trí ở",
    "options": [
      "bán cầu Tây.",
      "vùng ngoại chí tuyến.",
      "vùng nội chí tuyến.",
      "bán cầu Nam."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Việt Nam nằm trong vùng nội chí tuyến của bán cầu Bắc.",
    "tips": "Đáp án C: vùng nội chí tuyến."
  },
  {
    "id": "kntt_b1_mc_20",
    "type": "multiple_choice",
    "text": "Phần đất liền của nước ta",
    "options": [
      "thu hẹp theo chiều bắc - nam.",
      "giáp với Biển Đông rộng lớn.",
      "tiếp giáp với 4 quốc gia khác.",
      "gồm hàng triệu đảo lớn nhỏ."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Phần đất liền nước ta giáp Biển Đông rộng lớn. Phương án C đã được hiệu chỉnh thành \"tiếp giáp với 4 quốc gia khác\" nên sai; thực tế Việt Nam có biên giới đất liền với 3 quốc gia là Trung Quốc, Lào và Campuchia.",
    "tips": "Đáp án B: giáp với Biển Đông rộng lớn."
  },
  {
    "id": "kntt_b1_mc_21",
    "type": "multiple_choice",
    "text": "Nước ta nằm ở",
    "options": [
      "khu vực phía tây Ấn Độ Dương.",
      "vùng nội chí tuyến bán cầu Bắc.",
      "rìa phía nam của vùng xích đạo.",
      "phía đông của Thái Bình Dương."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Vị trí 8°34′B đến khoảng 23°23′B đặt nước ta trong vùng nội chí tuyến bán cầu Bắc.",
    "tips": "Đáp án B: vùng nội chí tuyến bán cầu Bắc."
  },
  {
    "id": "kntt_b1_mc_22",
    "type": "multiple_choice",
    "text": "Vùng biển có chiều rộng 12 hải lí tính từ đường cơ sở ra phía biển là vùng",
    "options": [
      "tiếp giáp lãnh hải.",
      "thềm lục địa.",
      "đặc quyền kinh tế.",
      "lãnh hải."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Lãnh hải rộng 12 hải lí tính từ đường cơ sở ra phía biển.",
    "tips": "Đáp án D: lãnh hải."
  },
  {
    "id": "kntt_b1_mc_23",
    "type": "multiple_choice",
    "text": "Phía tây nước ta tiếp giáp với những quốc gia nào sau đây?",
    "options": [
      "Lào và Trung Quốc.",
      "Cam-pu-chia và Trung Quốc.",
      "Lào và Thái Lan.",
      "Lào và Cam-pu-chia."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Phía tây nước ta giáp Lào và Cam-pu-chia.",
    "tips": "Đáp án D: Lào và Cam-pu-chia."
  },
  {
    "id": "kntt_b1_mc_24",
    "type": "multiple_choice",
    "text": "Tỉnh nào sau đây giáp với Lào và Cam-pu-chia?",
    "options": [
      "Lâm Đồng.",
      "Quảng Ngãi.",
      "Gia Lai.",
      "Đắk Lắk."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Sau sắp xếp năm 2025, tỉnh Quảng Ngãi mới gồm Quảng Ngãi và Kon Tum cũ, giáp cả Lào và Cam-pu-chia.",
    "tips": "Đáp án B: Quảng Ngãi."
  },
  {
    "id": "kntt_b1_mc_25",
    "type": "multiple_choice",
    "text": "Vùng biển nước ta có đặc điểm nào sau đây?",
    "options": [
      "Mang tính chất ôn đới gió mùa.",
      "Nằm phía tây Thái Bình Dương.",
      "Thuộc vùng ít thiên tai.",
      "Giáp Đại Tây Dương."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Vùng biển Việt Nam nằm ở phía tây Biển Đông, thuộc phía tây Thái Bình Dương.",
    "tips": "Đáp án B: Nằm phía tây Thái Bình Dương."
  },
  {
    "id": "kntt_b1_mc_26",
    "type": "multiple_choice",
    "text": "Lãnh thổ nước ta",
    "options": [
      "nằm trong khu vực Đông Nam Á.",
      "chỉ chịu ảnh hưởng của gió mùa.",
      "tiếp giáp với nhiều đại dương.",
      "có vùng đất rộng hơn vùng biển."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Lãnh thổ Việt Nam thuộc khu vực Đông Nam Á.",
    "tips": "Đáp án A: nằm trong khu vực Đông Nam Á."
  },
  {
    "id": "kntt_b1_mc_27",
    "type": "multiple_choice",
    "text": "Tỉnh nào sau đây ở nước ta tiếp giáp với hai quốc gia trên đất liền?",
    "options": [
      "Điện Biên.",
      "Lào Cai.",
      "Cao Bằng.",
      "Tuyên Quang."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Điện Biên có biên giới với Trung Quốc và Lào.",
    "tips": "Đáp án A: Điện Biên."
  },
  {
    "id": "kntt_b1_mc_28",
    "type": "multiple_choice",
    "text": "Vùng biển Việt Nam nằm ở phía nào của Biển Đông?",
    "options": [
      "Phía đông.",
      "Phía tây.",
      "Phía nam.",
      "Phía bắc."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Vùng biển Việt Nam nằm ở phía tây của Biển Đông.",
    "tips": "Đáp án B: Phía tây."
  },
  {
    "id": "kntt_b1_mc_29",
    "type": "multiple_choice",
    "text": "Phần đất liền của nước ta",
    "options": [
      "nằm phía bắc của Trung Quốc.",
      "mở rộng đến hết vùng lãnh hải.",
      "trải dài trên nhiều vĩ độ.",
      "có điểm cực Tây giáp biển."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Phần đất liền kéo dài trên nhiều vĩ độ theo hướng Bắc - Nam.",
    "tips": "Đáp án C: trải dài trên nhiều vĩ độ."
  },
  {
    "id": "kntt_b1_mc_30",
    "type": "multiple_choice",
    "text": "Điểm cực Đông trên đất liền ở nước ta thuộc tỉnh nào sau đây?",
    "options": [
      "Tuyên Quang.",
      "Điện Biên.",
      "Khánh Hòa.",
      "Cà Mau."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Điểm cực Đông phần đất liền thuộc tỉnh Khánh Hòa.",
    "tips": "Đáp án C: Khánh Hòa."
  },
  {
    "id": "kntt_b1_tf_1",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Phần đất liền, phạm vi lãnh thổ Việt Nam được xác định bởi các điểm cực: cực Bắc ở khoảng vĩ độ 23°23′B; điểm cực Nam ở khoảng vĩ độ 8°34′B; điểm cực Tây ở khoảng kinh độ 102°09′Đ; điểm cực Đông ở khoảng kinh độ 109°28′Đ. Nước ta tiếp giáp với Trung Quốc, Lào, Cam-pu-chia và có chung Biển Đông với nhiều quốc gia.",
    "statements": [
      {
        "id": "kntt_b1_tf_1_a",
        "text": "a) Biên giới trên đất liền nước ta tiếp giáp với bốn quốc gia.",
        "isTrue": false
      },
      {
        "id": "kntt_b1_tf_1_b",
        "text": "b) Việt Nam nằm hoàn toàn trong vùng nội chí tuyến của bán cầu Bắc.",
        "isTrue": true
      },
      {
        "id": "kntt_b1_tf_1_c",
        "text": "c) Vị trí địa lí tạo thuận lợi cho nước ta phát triển tổng hợp kinh tế biển.",
        "isTrue": true
      },
      {
        "id": "kntt_b1_tf_1_d",
        "text": "d) Vị trí địa lí gây cản trở cho Việt Nam trong việc giao lưu với các quốc gia khác.",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Biên giới đất liền chỉ tiếp giáp 3 quốc gia: Trung Quốc, Lào, Cam-pu-chia.\nb) Đúng - Các điểm cực cho thấy toàn bộ phần đất liền nằm phía nam chí tuyến Bắc và phía bắc xích đạo.\nc) Đúng - Vị trí giáp Biển Đông rộng, gần tuyến hàng hải quốc tế thuận lợi phát triển tổng hợp kinh tế biển.\nd) Sai - Vị trí này tạo thuận lợi giao lưu khu vực và quốc tế, không phải cản trở."
  },
  {
    "id": "kntt_b1_tf_2",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Nước ta nằm trong khu vực Đông Nam Á, phần đất liền tiếp giáp với ba quốc gia. Trên biển, Việt Nam có chung Biển Đông với nhiều quốc gia khác. Nước ta nằm ở vị trí trung chuyển của các tuyến đường hàng hải và hàng không quốc tế.",
    "statements": [
      {
        "id": "kntt_b1_tf_2_a",
        "text": "a) Trên đất liền, nước ta có đường biên giới với Cam-pu-chia, Thái Lan và Lào.",
        "isTrue": false
      },
      {
        "id": "kntt_b1_tf_2_b",
        "text": "b) Nước ta là cửa ngõ thông ra biển của tất cả các quốc gia trong khu vực Đông Nam Á.",
        "isTrue": false
      },
      {
        "id": "kntt_b1_tf_2_c",
        "text": "c) Nước ta có nền văn hóa đa dạng do sự kết hợp giữa văn hóa bản địa và ảnh hưởng từ nhiều nền văn hóa khác trong khu vực, trên thế giới.",
        "isTrue": true
      },
      {
        "id": "kntt_b1_tf_2_d",
        "text": "d) Vị trí địa lí tạo thuận lợi để nước ta mở cửa hội nhập, thu hút đầu tư và hợp tác kinh tế với nhiều quốc gia trên thế giới.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Biên giới đất liền là Trung Quốc, Lào và Cam-pu-chia; không giáp Thái Lan.\nb) Sai - Việt Nam là cửa ngõ ra biển cho một số khu vực lân cận, không phải tất cả quốc gia Đông Nam Á.\nc) Đúng - Vị trí giao thoa, giao lưu lâu dài góp phần làm văn hóa Việt Nam đa dạng.\nd) Đúng - Nằm trên các tuyến hàng hải, hàng không quốc tế tạo thuận lợi hội nhập và thu hút đầu tư."
  },
  {
    "id": "kntt_b1_tf_3",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Lãnh thổ đất liền Việt Nam được giới hạn bởi bốn điểm cực: điểm cực Bắc ở khoảng vĩ độ 23°23′B, điểm cực Nam ở khoảng vĩ độ 8°34′B, điểm cực Tây ở khoảng kinh độ 102°09′Đ và điểm cực Đông ở khoảng kinh độ 109°28′Đ. Việt Nam có chung đường biên giới trên đất liền với Trung Quốc, Lào và Cam-pu-chia, đồng thời tiếp giáp Biển Đông.",
    "statements": [
      {
        "id": "kntt_b1_tf_3_a",
        "text": "a) Lãnh thổ phần đất liền nước ta kéo dài trên 17 vĩ độ.",
        "isTrue": false
      },
      {
        "id": "kntt_b1_tf_3_b",
        "text": "b) Việt Nam nằm hoàn toàn trong vùng nội chí tuyến Bắc bán cầu.",
        "isTrue": true
      },
      {
        "id": "kntt_b1_tf_3_c",
        "text": "c) Vị trí địa lí và đặc điểm hình dạng lãnh thổ của nước ta tạo điều kiện thuận lợi cho việc hình thành và phát triển các tuyến giao thông theo hướng đông - tây hơn so với hướng bắc - nam.",
        "isTrue": false
      },
      {
        "id": "kntt_b1_tf_3_d",
        "text": "d) Nước ta nằm hoàn toàn ở bán cầu Đông.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Chênh lệch vĩ độ giữa cực Bắc 23°23′B và cực Nam 8°34′B khoảng 14°49′, không trên 17°.\nb) Đúng - Toàn bộ phần đất liền nằm trong nội chí tuyến Bắc bán cầu.\nc) Sai - Lãnh thổ kéo dài Bắc - Nam nên trục giao thông Bắc - Nam có ý nghĩa đặc biệt; không thể kết luận hướng Đông - Tây thuận lợi hơn.\nd) Đúng - Các kinh độ đều ở phía đông kinh tuyến Gốc nên nước ta nằm hoàn toàn ở bán cầu Đông."
  },
  {
    "id": "kntt_b1_tf_4",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Việt Nam nằm ở rìa phía đông của bán đảo Đông Dương, có lãnh thổ kéo dài và hẹp ngang, tiếp giáp với nhiều quốc gia và Biển Đông rộng lớn. Vị trí địa lí ảnh hưởng rõ rệt đến tự nhiên, làm cho khí hậu nước ta mang tính chất nhiệt đới ẩm gió mùa; đồng thời tạo điều kiện giao lưu kinh tế, văn hóa và có ý nghĩa chiến lược về quốc phòng và an ninh.",
    "statements": [
      {
        "id": "kntt_b1_tf_4_a",
        "text": "a) Việt Nam ở phía đông bán đảo Đông Dương và có lãnh thổ kéo dài theo hướng Bắc - Nam.",
        "isTrue": true
      },
      {
        "id": "kntt_b1_tf_4_b",
        "text": "b) Vị trí địa lí khiến khí hậu nước ta mang tính chất ôn đới hải dương quanh năm.",
        "isTrue": false
      },
      {
        "id": "kntt_b1_tf_4_c",
        "text": "c) Vị trí địa lí mang lại ý nghĩa chiến lược quan trọng về quốc phòng và an ninh.",
        "isTrue": true
      },
      {
        "id": "kntt_b1_tf_4_d",
        "text": "d) Việt Nam có điều kiện giao lưu kinh tế, thu hút vốn đầu tư nước ngoài chủ yếu nhờ sự tương đồng về tự nhiên và văn hóa - xã hội với các quốc gia láng giềng.",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Việt Nam ở rìa đông bán đảo Đông Dương, lãnh thổ kéo dài rõ theo hướng Bắc - Nam.\nb) Sai - Khí hậu nước ta là nhiệt đới ẩm gió mùa, không phải ôn đới hải dương.\nc) Đúng - Vị trí ở khu vực chiến lược và giáp Biển Đông tạo ý nghĩa lớn về quốc phòng, an ninh.\nd) Sai - Thu hút đầu tư và giao lưu chủ yếu do vị trí, thị trường, hội nhập, hạ tầng và nhiều nhân tố; không chủ yếu vì sự tương đồng tự nhiên - văn hóa với láng giềng."
  },
  {
    "id": "kntt_b1_sa_1",
    "type": "short_answer",
    "text": "Khi ở thành phố Luân Đôn (múi giờ số 0) đang là 6 giờ thì cùng lúc đó ở thành phố Bắc Kinh (múi giờ số 8) đang là mấy giờ?\nTrả lời: ............................................................",
    "correctAnswer": "14",
    "unit": "giờ",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Bắc Kinh ở múi giờ 8, Luân Đôn ở múi 0 nên chênh +8 giờ. 6 + 8 = 14 giờ.",
    "tips": "Đáp số: 14 giờ"
  },
  {
    "id": "kntt_b1_sa_2",
    "type": "short_answer",
    "text": "Khi ở thành phố Luân Đôn (múi giờ số 0) đang là 6 giờ thì cùng lúc đó ở thành phố Tô-ky-ô (múi giờ số 9) đang là mấy giờ?\nTrả lời: ............................................................",
    "correctAnswer": "15",
    "unit": "giờ",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Tô-ky-ô ở múi giờ 9, chênh Luân Đôn +9 giờ. 6 + 9 = 15 giờ.",
    "tips": "Đáp số: 15 giờ"
  },
  {
    "id": "kntt_b1_sa_3",
    "type": "short_answer",
    "text": "Khi ở thành phố Mát-xcơ-va (múi giờ số 3) đang là 5 giờ thì cùng lúc đó thành phố Hà Nội (múi giờ số 7) là mấy giờ?\nTrả lời: ............................................................",
    "correctAnswer": "9",
    "unit": "giờ",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Hà Nội múi 7, Mát-xcơ-va múi 3, chênh +4 giờ. 5 + 4 = 9 giờ.",
    "tips": "Đáp số: 9 giờ"
  },
  {
    "id": "kntt_b1_sa_4",
    "type": "short_answer",
    "text": "Khi ở thành phố Mát-xcơ-va (múi giờ số 3) đang là 5 giờ thì cùng lúc đó thành phố Gia-các-ta (múi giờ số 8) là mấy giờ?\nTrả lời: ............................................................",
    "correctAnswer": "10",
    "unit": "giờ",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Gia-các-ta múi 8, Mát-xcơ-va múi 3, chênh +5 giờ. 5 + 5 = 10 giờ.",
    "tips": "Đáp số: 10 giờ"
  },
  {
    "id": "kntt_b1_sa_5",
    "type": "short_answer",
    "text": "Một máy bay xuất phát từ Hà Nội (múi giờ số 7) lúc 5 giờ và hạ cánh xuống Can-bê-ra (múi giờ số 9) sau 10 giờ bay. Cho biết lúc máy bay hạ cánh thì ở Can-bê-ra là mấy giờ?\nTrả lời: ............................................................",
    "correctAnswer": "17",
    "unit": "giờ",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Sau 10 giờ bay, theo giờ Hà Nội: 5 + 10 = 15 giờ. Can-bê-ra múi 9 sớm hơn Hà Nội múi 7 là 2 giờ: 15 + 2 = 17 giờ.",
    "tips": "Đáp số: 17 giờ"
  },
  {
    "id": "kntt_b1_sa_6",
    "type": "short_answer",
    "text": "Một máy bay xuất phát từ Hà Nội (múi giờ số 7) lúc 5 giờ và hạ cánh xuống Ma-ni-la (múi giờ số 8) sau 3 giờ bay. Cho biết lúc máy bay hạ cánh thì ở Ma-ni-la là mấy giờ?\nTrả lời: ............................................................",
    "correctAnswer": "9",
    "unit": "giờ",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 1: Vị trí địa lí và phạm vi lãnh thổ",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Sau 3 giờ bay, theo giờ Hà Nội: 5 + 3 = 8 giờ. Ma-ni-la múi 8 sớm hơn Hà Nội 1 giờ: 8 + 1 = 9 giờ.",
    "tips": "Đáp số: 9 giờ"
  },
  {
    "id": "kntt_b2_mc_1",
    "type": "multiple_choice",
    "text": "Nước ta nằm hoàn toàn trong vùng nội chí tuyến bán cầu Bắc nên có",
    "options": [
      "gió mùa thổi quanh năm.",
      "bức xạ Mặt Trời lớn.",
      "nhiều loại đất khác nhau.",
      "nhiều sông ngòi nhỏ."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Vị trí nội chí tuyến làm góc nhập xạ lớn và tổng bức xạ Mặt Trời lớn.",
    "tips": "Đáp án B: bức xạ Mặt Trời lớn."
  },
  {
    "id": "kntt_b2_mc_2",
    "type": "multiple_choice",
    "text": "Hệ sinh thái rừng nguyên sinh đặc trưng cho khí hậu nóng ẩm của nước ta là",
    "options": [
      "rừng rậm nhiệt đới ẩm lá rộng thường xanh.",
      "rừng nhiệt đới gió mùa thường xanh.",
      "rừng thưa nhiệt đới khô rụng lá theo mùa.",
      "rừng nhiệt đới gió mùa nửa rụng lá."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Trong điều kiện nóng ẩm, hệ sinh thái nguyên sinh điển hình là rừng rậm nhiệt đới ẩm lá rộng thường xanh.",
    "tips": "Đáp án A: rừng rậm nhiệt đới ẩm lá rộng thường xanh."
  },
  {
    "id": "kntt_b2_mc_3",
    "type": "multiple_choice",
    "text": "Vào mùa đông, gió mùa Đông Bắc ở miền Bắc nước ta thổi xen kẽ với",
    "options": [
      "Tín phong bán cầu Nam.",
      "phơn Tây Nam.",
      "Tín phong bán cầu Bắc.",
      "gió Tây ôn đới."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Mùa đông miền Bắc có gió mùa Đông Bắc hoạt động xen kẽ Tín phong bán cầu Bắc.",
    "tips": "Đáp án C: Tín phong bán cầu Bắc."
  },
  {
    "id": "kntt_b2_mc_4",
    "type": "multiple_choice",
    "text": "Biểu hiện nào sau đây đúng với thiên nhiên ở đai nhiệt đới gió mùa?",
    "options": [
      "Nhiệt độ thấp dưới 15°C, đất mùn thô, sinh vật ôn đới đa dạng.",
      "Khí hậu mát mẻ, đất feralit có mùn, rừng lá kim.",
      "Nhiệt độ cao, đất feralit đỏ vàng và nâu đỏ, sinh vật nhiệt đới đa dạng.",
      "Nhiệt độ cao, đất mùn thô, sinh vật nhiệt đới đa dạng."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Đai nhiệt đới gió mùa có nền nhiệt cao, đất feralit đỏ vàng/nâu đỏ và sinh vật nhiệt đới phong phú. Lưu ý TTCM: Nội dung về đai cao gần với Bài 3; nên cân nhắc chuyển vị trí trong ngân hàng.",
    "tips": "Đáp án C: Nhiệt độ cao, đất feralit đỏ vàng và nâu đỏ, sinh vật nhiệt đới đa dạng."
  },
  {
    "id": "kntt_b2_mc_5",
    "type": "multiple_choice",
    "text": "Loại gió nào sau đây gây mưa lớn cho Nam Bộ nước ta vào giữa và cuối mùa hạ?",
    "options": [
      "Gió mùa Tây Nam.",
      "Tín phong bán cầu Bắc.",
      "Gió phơn Tây Nam.",
      "Gió mùa Đông Bắc."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Giữa và cuối mùa hạ, gió mùa Tây Nam cùng dải hội tụ nhiệt đới gây mưa lớn ở Nam Bộ và nhiều nơi.",
    "tips": "Đáp án A: Gió mùa Tây Nam."
  },
  {
    "id": "kntt_b2_mc_6",
    "type": "multiple_choice",
    "text": "Biểu hiện của quá trình phong hóa hóa học làm biến đổi bề mặt địa hình nước ta là",
    "options": [
      "hiện tượng xâm thực.",
      "hình thành địa hình cacxtơ.",
      "hiện tượng bào mòn, rửa trôi.",
      "đất trượt, đá lở ở sườn dốc."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Phong hóa hóa học mạnh ở đá vôi tạo địa hình cacxtơ với hang động, hố sụt, thung khô.",
    "tips": "Đáp án B: hình thành địa hình cacxtơ."
  },
  {
    "id": "kntt_b2_mc_7",
    "type": "multiple_choice",
    "text": "Hằng năm, lãnh thổ nước ta nhận được lượng bức xạ Mặt Trời lớn là do",
    "options": [
      "góc nhập xạ lớn và có hai lần Mặt Trời lên thiên đỉnh.",
      "góc nhập xạ lớn và thời gian chiếu sáng kéo dài.",
      "góc nhập xạ lớn và giáp Biển Đông rộng lớn.",
      "góc nhập xạ lớn và hoạt động của gió mùa."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Nằm trong nội chí tuyến nên góc nhập xạ lớn và phần lớn nơi có hai lần Mặt Trời lên thiên đỉnh.",
    "tips": "Đáp án A: góc nhập xạ lớn và có hai lần Mặt Trời lên thiên đỉnh."
  },
  {
    "id": "kntt_b2_mc_8",
    "type": "multiple_choice",
    "text": "Vào mùa đông, gió mùa Đông Bắc ở miền Bắc nước ta thổi xen kẽ với gió",
    "options": [
      "Tây ôn đới.",
      "Tín phong bán cầu Bắc.",
      "phơn Tây Nam.",
      "Tín phong bán cầu Nam."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Gió mùa Đông Bắc xen kẽ Tín phong bán cầu Bắc trong mùa đông.",
    "tips": "Đáp án B: Tín phong bán cầu Bắc."
  },
  {
    "id": "kntt_b2_mc_9",
    "type": "multiple_choice",
    "text": "Loại đất nào sau đây chiếm diện tích lớn nhất ở nước ta?",
    "options": [
      "Đất xám bạc màu.",
      "Đất mùn thô.",
      "Đất phù sa.",
      "Đất feralit."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Địa hình đồi núi chiếm phần lớn diện tích nên đất feralit là nhóm đất có diện tích lớn nhất.",
    "tips": "Đáp án D: Đất feralit."
  },
  {
    "id": "kntt_b2_mc_10",
    "type": "multiple_choice",
    "text": "Hệ sinh thái rừng tiêu biểu nhất cho thiên nhiên nhiệt đới ẩm gió mùa ở nước ta là",
    "options": [
      "rừng gỗ lá kim.",
      "rừng nhiệt đới ẩm thường xanh.",
      "rừng thưa khô hạn.",
      "rừng ngập mặn ven biển."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Rừng nhiệt đới ẩm thường xanh là hệ sinh thái tiêu biểu của thiên nhiên nhiệt đới ẩm gió mùa.",
    "tips": "Đáp án B: rừng nhiệt đới ẩm thường xanh."
  },
  {
    "id": "kntt_b2_mc_11",
    "type": "multiple_choice",
    "text": "Quá trình hình thành đất đặc trưng cho thiên nhiên nhiệt đới ẩm gió mùa ở nước ta là",
    "options": [
      "quá trình feralit.",
      "quá trình băng hà.",
      "quá trình podzol hóa.",
      "quá trình tạo đất phù sa."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Nhiệt ẩm cao và rửa trôi mạnh làm quá trình feralit trở thành quá trình hình thành đất đặc trưng.",
    "tips": "Đáp án A: quá trình feralit."
  },
  {
    "id": "kntt_b2_mc_12",
    "type": "multiple_choice",
    "text": "Đặc điểm nào sau đây thể hiện tính chất ẩm của khí hậu nước ta?",
    "options": [
      "Nhiệt độ giảm dần từ Bắc vào Nam.",
      "Nhiệt độ trung bình năm cao.",
      "Có hai mùa gió thổi theo hướng ngược nhau.",
      "Lượng mưa dồi dào, độ ẩm lớn."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Tính ẩm thể hiện ở lượng mưa lớn, độ ẩm không khí cao và cân bằng ẩm dương.",
    "tips": "Đáp án D: Lượng mưa dồi dào, độ ẩm lớn."
  },
  {
    "id": "kntt_b2_mc_13",
    "type": "multiple_choice",
    "text": "Ở nước ta, gió mùa Đông Bắc hoạt động chủ yếu vào khoảng thời gian nào?",
    "options": [
      "Từ tháng 5 đến tháng 10.",
      "Từ tháng 6 đến tháng 12.",
      "Từ tháng 11 đến tháng 4 năm sau.",
      "Từ tháng 3 đến tháng 9."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Gió mùa Đông Bắc hoạt động chủ yếu từ tháng 11 đến tháng 4 năm sau.",
    "tips": "Đáp án C: Từ tháng 11 đến tháng 4 năm sau."
  },
  {
    "id": "kntt_b2_mc_14",
    "type": "multiple_choice",
    "text": "Tính chất nhiệt đới của khí hậu nước ta thể hiện rõ nhất ở đặc điểm nào sau đây?",
    "options": [
      "Có nhiều loại gió địa phương.",
      "Nhiệt độ trung bình năm cao.",
      "Lượng mưa phân bố không đều.",
      "Mùa đông lạnh, khô."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Tính nhiệt đới thể hiện rõ ở nền nhiệt cao, nhiệt độ trung bình năm phần lớn trên 20°C.",
    "tips": "Đáp án B: Nhiệt độ trung bình năm cao."
  },
  {
    "id": "kntt_b2_mc_15",
    "type": "multiple_choice",
    "text": "Biểu hiện nào sau đây thể hiện tính chất nhiệt đới của khí hậu nước ta?",
    "options": [
      "Cân bằng ẩm luôn dương.",
      "Biên độ nhiệt độ năm cao.",
      "Số giờ nắng trong năm ít.",
      "Nhiệt độ trung bình năm cao."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Nhiệt độ trung bình năm cao là biểu hiện trực tiếp của tính chất nhiệt đới.",
    "tips": "Đáp án D: Nhiệt độ trung bình năm cao."
  },
  {
    "id": "kntt_b2_mc_16",
    "type": "multiple_choice",
    "text": "Đặc điểm của đất feralit là",
    "options": [
      "có màu đen, xốp, thoát nước.",
      "có màu đỏ vàng, chua.",
      "có màu nâu, khó thoát nước.",
      "có màu đỏ vàng, mặn."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Đất feralit thường có màu đỏ vàng, chua do tích tụ ôxit sắt, nhôm và rửa trôi bazơ.",
    "tips": "Đáp án B: có màu đỏ vàng, chua."
  },
  {
    "id": "kntt_b2_mc_17",
    "type": "multiple_choice",
    "text": "Tính chất nhiệt đới ẩm gió mùa của sông ngòi nước ta biểu hiện qua đặc điểm nào sau đây?",
    "options": [
      "Chế độ nước sông thay đổi theo mùa.",
      "Sông ngòi hướng tây bắc - đông nam.",
      "Độ dốc lòng sông ở vùng đồi núi lớn.",
      "Diện tích lưu vực các sông khác nhau."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Mưa theo mùa làm chế độ nước sông biến đổi rõ theo mùa.",
    "tips": "Đáp án A: Chế độ nước sông thay đổi theo mùa."
  },
  {
    "id": "kntt_b2_mc_18",
    "type": "multiple_choice",
    "text": "Do có lãnh thổ nằm trong vùng nội chí tuyến của bán cầu Bắc nên nước ta có",
    "options": [
      "lượng mưa lớn, độ ẩm cao.",
      "nhiệt độ trung bình năm cao.",
      "khí hậu chia hai mùa mưa - khô.",
      "mạng lưới sông ngòi dày đặc."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Vị trí nội chí tuyến quyết định nền nhiệt cao.",
    "tips": "Đáp án B: nhiệt độ trung bình năm cao."
  },
  {
    "id": "kntt_b2_mc_19",
    "type": "multiple_choice",
    "text": "Phát biểu nào sau đây không đúng về tác động của khối khí nhiệt đới ẩm từ Bắc Ấn Độ Dương đến nước ta?",
    "options": [
      "Gây mưa cho Lào và khô nóng cho vùng Bắc Trung Bộ.",
      "Gây hiện tượng phơn cho sườn đông của Trường Sơn Bắc.",
      "Làm mùa mưa ở ven biển Nam Trung Bộ đến sớm hơn.",
      "Gây mưa sớm cho đồng bằng Nam Bộ và cao nguyên Trung Bộ."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Khối khí từ Bắc Ấn Độ Dương gây mưa đầu mùa hạ ở Nam Bộ, Tây Nguyên và hiệu ứng phơn ở Bắc Trung Bộ; không làm mùa mưa ven biển Nam Trung Bộ đến sớm.",
    "tips": "Đáp án C: Làm mùa mưa ở ven biển Nam Trung Bộ đến sớm hơn."
  },
  {
    "id": "kntt_b2_mc_20",
    "type": "multiple_choice",
    "text": "Phát biểu nào sau đây không đúng với khí hậu Việt Nam?",
    "options": [
      "Khí hậu có sự phân hóa đa dạng.",
      "Khí hậu mang tính chất nhiệt đới.",
      "Mùa đông lạnh kéo dài 2 - 3 tháng.",
      "Chịu tác động sâu sắc của gió mùa."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Mùa đông lạnh 2 - 3 tháng chỉ đặc trưng cho một bộ phận miền Bắc, không phải đặc điểm chung của khí hậu Việt Nam.",
    "tips": "Đáp án C: Mùa đông lạnh kéo dài 2 - 3 tháng."
  },
  {
    "id": "kntt_b2_mc_21",
    "type": "multiple_choice",
    "text": "Do tiếp giáp Biển Đông nên nước ta có",
    "options": [
      "tổng lượng mưa lớn, độ ẩm không khí cao.",
      "gió mùa Đông Bắc hoạt động ở mùa đông.",
      "một mùa có mưa nhiều, một mùa mưa ít.",
      "hai lần Mặt Trời lên thiên đỉnh trong năm."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Biển Đông cung cấp ẩm, làm tăng mưa và độ ẩm không khí.",
    "tips": "Đáp án A: tổng lượng mưa lớn, độ ẩm không khí cao."
  },
  {
    "id": "kntt_b2_mc_22",
    "type": "multiple_choice",
    "text": "Vị trí nằm hoàn toàn trong vùng nội chí tuyến nên nước ta có",
    "options": [
      "lượng mưa lớn.",
      "khí hậu mát mẻ.",
      "nhiều sông lớn.",
      "nền nhiệt độ cao."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Nội chí tuyến làm tổng bức xạ lớn và nền nhiệt cao.",
    "tips": "Đáp án D: nền nhiệt độ cao."
  },
  {
    "id": "kntt_b2_mc_23",
    "type": "multiple_choice",
    "text": "Tính chất của gió mùa Đông Bắc nửa đầu mùa đông ở miền Bắc nước ta là",
    "options": [
      "ẩm ướt.",
      "lạnh ẩm.",
      "lạnh khô.",
      "khô hanh."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Đầu mùa đông, khối khí lạnh đi qua lục địa nên lạnh và khô.",
    "tips": "Đáp án C: lạnh khô."
  },
  {
    "id": "kntt_b2_mc_24",
    "type": "multiple_choice",
    "text": "Phát biểu nào sau đây đúng với biểu hiện của thiên nhiên nhiệt đới ẩm gió mùa ở nước ta?",
    "options": [
      "Cán cân bức xạ quanh năm âm.",
      "Chế độ nước sông không phân mùa.",
      "Xâm thực mạnh ở miền đồi núi.",
      "Sinh vật cận nhiệt đới chiếm ưu thế."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Mưa lớn trên địa hình dốc làm xâm thực mạnh ở miền đồi núi.",
    "tips": "Đáp án C: Xâm thực mạnh ở miền đồi núi."
  },
  {
    "id": "kntt_b2_mc_25",
    "type": "multiple_choice",
    "text": "Kiểu thời tiết lạnh ẩm xuất hiện vào nửa sau mùa đông ở miền Bắc nước ta là do",
    "options": [
      "khối khí lạnh di chuyển lệch đông qua biển.",
      "ảnh hưởng của gió mùa hạ đến sớm.",
      "khối khí nhiệt đới ẩm Bắc Ấn Độ Dương.",
      "gió mùa đông đi qua lục địa phương Bắc."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Cuối mùa đông, khối khí lạnh lệch đông qua biển được tăng ẩm, gây thời tiết lạnh ẩm và mưa phùn.",
    "tips": "Đáp án A: khối khí lạnh di chuyển lệch đông qua biển."
  },
  {
    "id": "kntt_b2_mc_26",
    "type": "multiple_choice",
    "text": "Đặc điểm nào sau đây của sông ngòi nước ta là hệ quả của khí hậu nhiệt đới ẩm gió mùa?",
    "options": [
      "Phần lớn sông đều ngắn, dốc, dòng chảy phức tạp.",
      "Sông có lưu lượng nước lớn, hàm lượng phù sa cao.",
      "Lượng nước phân bố không đều giữa các hệ thống sông.",
      "Phần lớn sông chảy theo hướng tây bắc - đông nam."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Mưa nhiều và xâm thực mạnh tạo lưu lượng nước lớn, vận chuyển nhiều phù sa.",
    "tips": "Đáp án B: Sông có lưu lượng nước lớn, hàm lượng phù sa cao."
  },
  {
    "id": "kntt_b2_mc_27",
    "type": "multiple_choice",
    "text": "Khu vực nào sau đây chịu ảnh hưởng mạnh nhất của gió phơn Tây Nam?",
    "options": [
      "Nam Trung Bộ.",
      "Tây Bắc.",
      "Bắc Trung Bộ.",
      "Đông Bắc."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Bắc Trung Bộ ở sườn khuất gió khi gió tây nam vượt Trường Sơn, nên chịu phơn mạnh.",
    "tips": "Đáp án C: Bắc Trung Bộ."
  },
  {
    "id": "kntt_b2_mc_28",
    "type": "multiple_choice",
    "text": "Nước ta giáp Biển Đông nên có",
    "options": [
      "một mùa có mưa nhiều và một mùa mưa ít.",
      "gió mùa Đông Bắc hoạt động ở mùa đông.",
      "tổng lượng mưa lớn, độ ẩm không khí cao.",
      "hai lần Mặt Trời lên thiên đỉnh trong năm."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Biển Đông là nguồn ẩm lớn, làm tổng lượng mưa và độ ẩm cao.",
    "tips": "Đáp án C: tổng lượng mưa lớn, độ ẩm không khí cao."
  },
  {
    "id": "kntt_b2_mc_29",
    "type": "multiple_choice",
    "text": "Gió mùa mùa đông từ áp cao Xi-bia thổi vào nước ta có hướng",
    "options": [
      "tây nam.",
      "đông nam.",
      "đông bắc.",
      "tây bắc."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Khối khí từ áp cao Xi-bia xâm nhập theo hướng đông bắc.",
    "tips": "Đáp án C: đông bắc."
  },
  {
    "id": "kntt_b2_mc_30",
    "type": "multiple_choice",
    "text": "Lãnh thổ trải dài trên nhiều vĩ độ nên nước ta có",
    "options": [
      "nhiệt độ thay đổi theo chiều Bắc - Nam.",
      "Tín phong bán cầu Bắc thổi quanh năm.",
      "lượng mưa tăng nhanh từ Bắc vào Nam.",
      "gió mùa luân phiên hoạt động trong năm."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Lãnh thổ kéo dài theo vĩ độ làm nền nhiệt biến đổi rõ từ Bắc vào Nam.",
    "tips": "Đáp án A: nhiệt độ thay đổi theo chiều Bắc - Nam."
  },
  {
    "id": "kntt_b2_mc_31",
    "type": "multiple_choice",
    "text": "Có nguồn gốc xuất phát từ áp cao Xi-bia thổi vào nước ta là gió nào sau đây?",
    "options": [
      "Gió phơn Tây Nam.",
      "Gió mùa Đông Bắc.",
      "Gió mùa Tây Nam.",
      "Gió Tín phong."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Gió mùa Đông Bắc có nguồn gốc từ áp cao Xi-bia.",
    "tips": "Đáp án B: Gió mùa Đông Bắc."
  },
  {
    "id": "kntt_b2_mc_32",
    "type": "multiple_choice",
    "text": "Do tác động của gió mùa Đông Bắc nên nửa đầu mùa đông ở miền Bắc nước ta thường có kiểu thời tiết",
    "options": [
      "ấm, ẩm.",
      "lạnh, khô.",
      "lạnh, ẩm.",
      "ấm, khô."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Nửa đầu mùa đông, gió mùa Đông Bắc mang tính lạnh, khô.",
    "tips": "Đáp án B: lạnh, khô."
  },
  {
    "id": "kntt_b2_mc_33",
    "type": "multiple_choice",
    "text": "Gió Tín phong bán cầu Bắc chiếm ưu thế từ khu vực dãy Bạch Mã trở vào Nam có hướng",
    "options": [
      "Tây Bắc.",
      "Đông Bắc.",
      "Tây Nam.",
      "Đông Nam."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Tín phong bán cầu Bắc có hướng chủ yếu đông bắc.",
    "tips": "Đáp án B: Đông Bắc."
  },
  {
    "id": "kntt_b2_mc_34",
    "type": "multiple_choice",
    "text": "Tính chất nhiệt đới gió mùa của sông ngòi nước ta thể hiện rõ nhất ở đặc điểm",
    "options": [
      "lòng sông rộng và sâu.",
      "lũ tập trung chủ yếu vào mùa mưa.",
      "nhiều sông ngắn và dốc.",
      "sông ngòi chảy theo nhiều hướng khác nhau."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Tính mùa của mưa làm lũ tập trung vào mùa mưa, thể hiện rõ tính gió mùa của sông ngòi.",
    "tips": "Đáp án B: lũ tập trung chủ yếu vào mùa mưa."
  },
  {
    "id": "kntt_b2_tf_1",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Áp cao Xi-bia là trung tâm áp cao nhiệt lực hình thành do các lục địa Á - Âu rộng lớn bị mất nhiệt mạnh vào mùa đông. Nhiệt độ trong mùa đông tại đây dao động từ -40°C đến -15°C, trung bình là -24°C. Trị số khí áp ở trung tâm của áp cao này khoảng 1040 mb, cực đại có thể lên đến 1080 mb.",
    "statements": [
      {
        "id": "kntt_b2_tf_1_a",
        "text": "a) Gió mùa Đông Bắc của nước ta xuất phát từ áp cao Xi-bia.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_1_b",
        "text": "b) Nửa đầu mùa đông, gió mùa Đông Bắc có tính chất lạnh, khô.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_1_c",
        "text": "c) Gió mùa Đông Bắc lấn sâu vào nước ta chủ yếu do đồi núi thấp.",
        "isTrue": false
      },
      {
        "id": "kntt_b2_tf_1_d",
        "text": "d) Gió mùa Đông Bắc là nguyên nhân gây nên mùa khô ở Nam Bộ.",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Gió mùa Đông Bắc có nguồn gốc từ áp cao Xi-bia.\nb) Đúng - Nửa đầu mùa đông khối khí đi qua lục địa nên lạnh, khô.\nc) Sai - Khả năng xâm nhập sâu liên quan mạnh đến hướng địa hình mở về phía bắc - đông bắc và các dãy núi; nói chủ yếu do \"đồi núi thấp\" là chưa đúng.\nd) Sai - Nam Bộ mùa khô chủ yếu do Tín phong bán cầu Bắc; gió mùa Đông Bắc suy yếu mạnh về phía nam."
  },
  {
    "id": "kntt_b2_tf_2",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Từ tháng 11 đến tháng 4 năm sau, miền Bắc nước ta chịu tác động của gió mùa Đông Bắc. Nửa đầu mùa đông, miền Bắc có thời tiết lạnh khô; nửa sau mùa đông có thời tiết lạnh ẩm, có mưa phùn ở vùng ven biển và các đồng bằng ở Bắc Bộ và Bắc Trung Bộ. Từ 16°B trở vào Nam, khối khí lạnh đã bị suy yếu nên Tín phong bán cầu Bắc chiếm ưu thế.",
    "statements": [
      {
        "id": "kntt_b2_tf_2_a",
        "text": "a) Gió mùa Đông Bắc di chuyển quãng đường dài trên lục địa, gây nên thời tiết lạnh khô vào đầu mùa đông ở miền Bắc.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_2_b",
        "text": "b) Gió mùa Đông Bắc là nguyên nhân chính tạo nên mùa khô ở Nam Bộ và tây Trường Sơn Nam.",
        "isTrue": false
      },
      {
        "id": "kntt_b2_tf_2_c",
        "text": "c) Nửa đầu mùa đông, miền Bắc có thời tiết lạnh ẩm mưa phùn.",
        "isTrue": false
      },
      {
        "id": "kntt_b2_tf_2_d",
        "text": "d) Gió mùa Đông Bắc tác động yếu đến miền Nam do ảnh hưởng của dãy Bạch Mã.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Đầu mùa đông, khối khí lạnh đi xa trên lục địa nên khô và lạnh.\nb) Sai - Mùa khô Nam Bộ và tây Trường Sơn Nam chủ yếu do Tín phong bán cầu Bắc, không phải gió mùa Đông Bắc.\nc) Sai - Mưa phùn lạnh ẩm đặc trưng nửa sau mùa đông, không phải nửa đầu.\nd) Đúng - Dãy Bạch Mã cùng sự suy yếu theo vĩ độ làm ảnh hưởng gió mùa Đông Bắc giảm mạnh về phía nam."
  },
  {
    "id": "kntt_b2_tf_3",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Sự diễn biến của gió mùa mùa hạ rất phức tạp, nguồn gốc của các luồng gió mùa mùa hạ cũng không đồng nhất trong thời gian và không gian. Xét về nguồn gốc, gió mùa mùa hạ có khi là Tín phong nam bán cầu đổi hướng khi vượt qua xích đạo lên bắc bán cầu, có khi chỉ là gió bắc bán cầu bị hút vào áp thấp nóng Ấn Độ - Mianma.",
    "statements": [
      {
        "id": "kntt_b2_tf_3_a",
        "text": "a) Gió mùa mùa hạ hoạt động ở nước ta chủ yếu trong thời gian từ tháng 5 đến tháng 10.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_3_b",
        "text": "b) Gió Tây Nam đầu mùa hạ gây thời tiết nóng và khô chủ yếu cho vùng Nam Bộ nước ta.",
        "isTrue": false
      },
      {
        "id": "kntt_b2_tf_3_c",
        "text": "c) Gió mùa Tây Nam xuất phát từ cao áp cận chí tuyến Nam bán cầu thường gây mưa nhiều cho cả nước ta.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_3_d",
        "text": "d) Tác động của dải hội tụ nhiệt đới ở nước ta là gây mưa lớn vào mùa hạ, tháng mưa cực đại lùi dần từ Bắc vào Nam.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Gió mùa mùa hạ hoạt động chủ yếu từ tháng 5 đến tháng 10.\nb) Sai - Đầu mùa hạ, gió tây nam gây mưa ở Nam Bộ và Tây Nguyên; khô nóng chủ yếu ở Bắc Trung Bộ và một phần Tây Bắc do hiệu ứng phơn.\nc) Đúng - Giữa và cuối mùa hạ, luồng gió tây nam từ áp cao cận chí tuyến Nam bán cầu kết hợp dải hội tụ gây mưa rộng.\nd) Đúng - Dải hội tụ nhiệt đới gây mưa lớn; thời điểm mưa cực đại nhìn chung dịch muộn dần từ Bắc xuống Nam."
  },
  {
    "id": "kntt_b2_tf_4",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Nước ta có khí hậu nhiệt đới ẩm gió mùa. Hằng năm, lãnh thổ nước ta nhận được lượng bức xạ Mặt Trời lớn, tổng số giờ nắng trong năm từ 1400 đến 3000 giờ/năm. Nhiệt độ trung bình năm trên toàn quốc đều vượt 20°C (trừ vùng núi cao). Lượng mưa trung bình năm từ 1500 đến 2000 mm; độ ẩm không khí cao, trên 80%, cân bằng ẩm luôn dương. Khí hậu nước ta chịu ảnh hưởng mạnh mẽ của các khối khí hoạt động theo mùa với hai mùa gió chính là gió mùa mùa đông và gió mùa mùa hạ.",
    "statements": [
      {
        "id": "kntt_b2_tf_4_a",
        "text": "a) Khối khí gây mưa lớn vào giữa và cuối mùa hạ ở nước ta xuất phát từ áp cao cận chí tuyến bán cầu Nam.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_4_b",
        "text": "b) Cân bằng ẩm ở nước ta luôn dương do nhiệt độ cao, khí hậu phân thành hai mùa mưa khô rõ rệt.",
        "isTrue": false
      },
      {
        "id": "kntt_b2_tf_4_c",
        "text": "c) Tính chất nhiệt đới của khí hậu được tạo từ nhiệt độ trung bình năm và số giờ nắng.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_4_d",
        "text": "d) Nước ta có lượng mưa lớn chủ yếu do vị trí giáp biển, có gió Mậu dịch thổi theo hướng đông bắc.",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Giữa - cuối mùa hạ, gió tây nam có nguồn từ áp cao cận chí tuyến bán cầu Nam.\nb) Sai - Cân bằng ẩm dương vì lượng mưa lớn hơn lượng bốc hơi, không phải do nền nhiệt cao hay chỉ vì phân mùa mưa - khô.\nc) Đúng - Nền nhiệt cao và nhiều giờ nắng là những biểu hiện quan trọng của tính nhiệt đới.\nd) Sai - Mưa lớn do tác động tổng hợp của gió mùa, Biển Đông và địa hình; không chủ yếu do Tín phong đông bắc."
  },
  {
    "id": "kntt_b2_tf_5",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Nước ta có lượng mưa trung bình năm cao, đạt từ 1500 – 2000 mm. Thậm chí, tại những vùng núi cao và các sườn núi chắn gió, lượng mưa có thể lên tới 3500 – 4000 mm. Độ ẩm tương đối của không khí trung bình năm từ 80% đến 85%, cân bằng ẩm trong năm luôn dương.",
    "statements": [
      {
        "id": "kntt_b2_tf_5_a",
        "text": "a) Nội dung trên thể hiện tính chất nhiệt đới ẩm của khí hậu nước ta.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_5_b",
        "text": "b) Lượng bốc hơi thấp hơn lượng mưa nên cân bằng ẩm trong năm luôn dương.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_5_c",
        "text": "c) Lượng mưa nước ta có sự thay đổi, tăng dần theo chiều từ bắc vào nam.",
        "isTrue": false
      },
      {
        "id": "kntt_b2_tf_5_d",
        "text": "d) Sự phân hoá lượng mưa theo không gian ở nước ta chủ yếu do tác động của gió và địa hình.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Ngữ liệu phản ánh lượng mưa, độ ẩm cao - biểu hiện tính ẩm của khí hậu nhiệt đới ẩm.\nb) Đúng - Cân bằng ẩm = lượng mưa - lượng bốc hơi; mưa lớn hơn bốc hơi nên cân bằng dương.\nc) Sai - Lượng mưa không tăng đều từ Bắc vào Nam mà phân hóa phức tạp theo vùng.\nd) Đúng - Gió kết hợp địa hình đón/khuất gió là nguyên nhân chủ yếu làm mưa phân hóa theo không gian."
  },
  {
    "id": "kntt_b2_tf_6",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Sinh vật của nước ta đa dạng về thành phần loài, hệ sinh thái và có sự phân hóa. Trong đó, sinh vật nhiệt đới chiếm ưu thế, ngoài ra còn có các loài sinh vật nguồn gốc cận nhiệt và ôn đới. Hệ sinh thái đặc trưng là kiểu rừng nhiệt đới gió mùa gồm các loại rừng chủ yếu như rừng nhiệt đới gió mùa thường xanh, rừng gió mùa nửa rụng lá,... Tuy nhiên, hệ sinh thái này ở nước ta đang bị suy giảm nên cần có các biện pháp khoanh nuôi và bảo vệ hợp lí.",
    "statements": [
      {
        "id": "kntt_b2_tf_6_a",
        "text": "a) Nước ta có nhiều loại rừng thuộc hệ sinh thái rừng nhiệt đới gió mùa.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_6_b",
        "text": "b) Hệ sinh thái rừng nhiệt đới gió mùa chiếm ưu thế ở khu vực đồi núi thấp của nước ta chủ yếu do đặc điểm khí hậu và địa hình quy định.",
        "isTrue": true
      },
      {
        "id": "kntt_b2_tf_6_c",
        "text": "c) Sự xuất hiện các loài thực vật nguồn gốc cận nhiệt và ôn đới ở nước ta chủ yếu do vị trí địa lí nằm trong vùng nội chí tuyến, có nhiều loại đất.",
        "isTrue": false
      },
      {
        "id": "kntt_b2_tf_6_d",
        "text": "d) Bảo vệ hệ sinh thái rừng nhiệt đới gió mùa sẽ đẩy nhanh tăng trưởng kinh tế và chuyên môn hóa ngành nông nghiệp ở nước ta.",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Rừng nhiệt đới gió mùa có nhiều kiểu: thường xanh, nửa rụng lá, rừng thưa khô...\nb) Đúng - Ở đồi núi thấp, nền nhiệt ẩm cao và địa hình thấp tạo điều kiện hệ sinh thái nhiệt đới chiếm ưu thế.\nc) Sai - Loài cận nhiệt và ôn đới chủ yếu liên quan vĩ độ, mùa đông lạnh và đai cao, không phải do nằm trong nội chí tuyến và có nhiều đất.\nd) Sai - Bảo vệ rừng nhằm duy trì đa dạng sinh học, môi trường và phát triển bền vững; không thể quy chủ yếu vào tăng trưởng và chuyên môn hóa nông nghiệp."
  },
  {
    "id": "kntt_b2_sa_1",
    "type": "short_answer",
    "text": "Cho bảng số liệu:\nLưu lượng dòng chảy trung bình các tháng trên sông Đà (Trạm Lai Châu)\n(Đơn vị: m³/s)\n(Nguồn: Giáo trình Địa lí tự nhiên Việt Nam 2)\nCăn cứ vào bảng số liệu, hãy cho biết mùa lũ trên sông Đà (trạm Lai Châu) kéo dài bao nhiêu tháng?\nTrả lời: ............................................................",
    "context": "| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Sông Đà (Lai Châu) | 383 | 300 | 238 | 242 | 432 | 1 420 | 2 730 | 3 020 | 1 890 | 1 220 | 880 | 553 |",
    "correctAnswer": "5",
    "unit": "tháng",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Tổng 12 tháng = 13 308 m³/s; lưu lượng trung bình tháng = 13 308/12 = 1 109 m³/s. Các tháng có Q > 1 109 m³/s là tháng 6, 7, 8, 9, 10. Mùa lũ kéo dài 5 tháng.",
    "tips": "Đáp số: 5 tháng"
  },
  {
    "id": "kntt_b2_sa_2",
    "type": "short_answer",
    "text": "Cho bảng số liệu:\nLượng mưa các tháng năm 2024 tại trạm quan trắc Hà Nội (Láng)\n(Đơn vị: mm)\n(Nguồn: Niên giám thống kê Việt Nam năm 2024, NXB Thống kê)\nCăn cứ vào bảng số liệu trên, hãy cho biết tổng lượng mưa từ tháng 5 đến tháng 9 so với tổng lượng mưa năm 2024 tại trạm quan trắc Hà Nội chiếm bao nhiêu phần trăm (làm tròn kết quả đến một chữ số thập phân).\nTrả lời: ............................................................",
    "context": "| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Lượng mưa | 53,8 | 12,8 | 32,2 | 41,6 | 213,3 | 196,6 | 339,7 | 306,0 | 697,6 | 47,4 | 0,6 | 3,7 |",
    "correctAnswer": "90,1",
    "unit": "%",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Tổng lượng mưa tháng 5-9 = 213,3 + 196,6 + 339,7 + 306,0 + 697,6 = 1 753,2 mm. Tổng lượng mưa năm = 1 945,3 mm. Tỉ trọng = 1 753,2 / 1 945,3 × 100 = 90,1249% ≈ 90,1%.",
    "tips": "Đáp số: 90,1%"
  },
  {
    "id": "kntt_b3_mc_1",
    "type": "multiple_choice",
    "text": "Nguyên nhân chính dẫn đến sự phân hóa lượng mưa theo không gian ở nước ta là",
    "options": [
      "tác động của hướng các dãy núi.",
      "sự phân hóa độ cao của địa hình.",
      "tác động của gió mùa và sông ngòi.",
      "tác động của gió mùa và địa hình."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Lượng mưa phân hóa theo không gian chủ yếu do sự kết hợp giữa hoàn lưu gió mùa và tác động đón/khuất gió của địa hình.",
    "tips": "Đáp án D: tác động của gió mùa và địa hình."
  },
  {
    "id": "kntt_b3_mc_2",
    "type": "multiple_choice",
    "text": "Miền Nam Trung Bộ và Nam Bộ không có đai ôn đới chủ yếu do",
    "options": [
      "vị trí nằm gần xích đạo.",
      "không có gió mùa Đông Bắc.",
      "nằm kề vùng biển ấm rất rộng.",
      "không có núi cao trên 2600 m."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Đai ôn đới gió mùa trên núi chỉ hình thành trên khoảng 2 600 m; miền Nam Trung Bộ và Nam Bộ không có núi cao vượt ngưỡng này.",
    "tips": "Đáp án D: không có núi cao trên 2600 m."
  },
  {
    "id": "kntt_b3_mc_3",
    "type": "multiple_choice",
    "text": "So với miền Bắc và Đông Bắc Bắc Bộ, khí hậu miền Tây Bắc và Bắc Trung Bộ có",
    "options": [
      "mùa đông lạnh hơn.",
      "mùa hạ muộn hơn.",
      "tính chất nhiệt đới tăng dần.",
      "tính chất nhiệt đới giảm dần."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Ảnh hưởng gió mùa Đông Bắc suy yếu về phía tây và nam nên tính nhiệt đới của miền Tây Bắc và Bắc Trung Bộ tăng dần.",
    "tips": "Đáp án C: tính chất nhiệt đới tăng dần."
  },
  {
    "id": "kntt_b3_mc_4",
    "type": "multiple_choice",
    "text": "Hướng vòng cung của các dãy núi là nguyên nhân cơ bản khiến cho miền Bắc và Đông Bắc Bắc Bộ có mùa đông",
    "options": [
      "lạnh và kéo dài.",
      "khô, ẩm và ngắn.",
      "đến muộn nhưng rất lạnh.",
      "đến sớm nhưng bớt lạnh."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Các cánh cung mở về phía bắc và đông bắc tạo điều kiện gió mùa Đông Bắc xâm nhập sâu, làm mùa đông lạnh và kéo dài.",
    "tips": "Đáp án A: lạnh và kéo dài."
  },
  {
    "id": "kntt_b3_mc_5",
    "type": "multiple_choice",
    "text": "Sự phân hóa thiên nhiên theo độ cao ở nước ta biểu hiện rõ qua các thành phần",
    "options": [
      "khí hậu, đất đai, sinh vật.",
      "sông ngòi, đất đai, khí hậu.",
      "sinh vật, đất đai, sông ngòi.",
      "khí hậu, sinh vật, sông ngòi."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Phân hóa theo đai cao thể hiện đồng bộ qua khí hậu, đất và sinh vật.",
    "tips": "Đáp án A: khí hậu, đất đai, sinh vật."
  },
  {
    "id": "kntt_b3_mc_6",
    "type": "multiple_choice",
    "text": "Hệ sinh thái đặc trưng của đai cận nhiệt đới gió mùa trên núi là",
    "options": [
      "rừng thưa nhiệt đới và lá kim.",
      "rừng nhiệt đới lá rộng và lá kim.",
      "rừng cận nhiệt đới khô và lá kim.",
      "rừng cận nhiệt đới lá rộng và lá kim."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Đai cận nhiệt đới gió mùa trên núi đặc trưng bởi rừng cận nhiệt lá rộng và lá kim.",
    "tips": "Đáp án D: rừng cận nhiệt đới lá rộng và lá kim."
  },
  {
    "id": "kntt_b3_mc_7",
    "type": "multiple_choice",
    "text": "Loại đất chủ yếu ở vùng đồi núi thấp của đai nhiệt đới gió mùa ở nước ta là",
    "options": [
      "đất mùn.",
      "đất mùn thô.",
      "feralit có mùn.",
      "feralit đỏ vàng."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Đồi núi thấp thuộc đai nhiệt đới gió mùa nên đất feralit đỏ vàng chiếm ưu thế.",
    "tips": "Đáp án D: feralit đỏ vàng."
  },
  {
    "id": "kntt_b3_mc_8",
    "type": "multiple_choice",
    "text": "Sự phân hóa thiên nhiên giữa hai khu vực sườn đông và sườn tây của dãy Trường Sơn Nam chủ yếu do",
    "options": [
      "độ cao của địa hình và hướng các dãy núi.",
      "độ cao của địa hình và ảnh hưởng của biển.",
      "ảnh hưởng của Biển Đông và thảm thực vật.",
      "tác động của gió mùa và hướng các dãy núi."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Gió mùa kết hợp hướng Trường Sơn tạo đối lập rõ giữa sườn đông và sườn tây.",
    "tips": "Đáp án D: tác động của gió mùa và hướng các dãy núi."
  },
  {
    "id": "kntt_b3_mc_9",
    "type": "multiple_choice",
    "text": "Thiên nhiên vùng đồng bằng nước ta có mối quan hệ chặt chẽ với",
    "options": [
      "vùng đồi núi phía tây và thềm lục địa rộng.",
      "dải đồi núi phía tây và vùng biển phía đông.",
      "vùng bán bình nguyên và thềm lục địa rộng.",
      "dải đồi trung du và các cao nguyên xếp tầng."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Đồng bằng là vùng chuyển tiếp chịu liên hệ chặt với dải đồi núi phía tây và vùng biển phía đông.",
    "tips": "Đáp án B: dải đồi núi phía tây và vùng biển phía đông."
  },
  {
    "id": "kntt_b3_mc_10",
    "type": "multiple_choice",
    "text": "Cảnh quan thiên nhiên chủ yếu của vùng núi thấp Tây Bắc mang sắc thái của vùng có khí hậu",
    "options": [
      "nhiệt đới gió mùa.",
      "xích đạo gió mùa.",
      "cận nhiệt đới gió mùa.",
      "ôn đới gió mùa trên núi."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Vùng núi thấp Tây Bắc vẫn chủ yếu nằm trong đai nhiệt đới gió mùa.",
    "tips": "Đáp án A: nhiệt đới gió mùa."
  },
  {
    "id": "kntt_b3_mc_11",
    "type": "multiple_choice",
    "text": "Giữa hai sườn đông và tây của dãy Trường Sơn Nam có sự đối lập về thời gian hai mùa mưa và mùa khô là do ảnh hưởng chủ yếu của",
    "options": [
      "dãy núi Bạch Mã kết hợp với ảnh hưởng của gió mùa.",
      "dãy núi Trường Sơn kết hợp với ảnh hưởng của gió mùa.",
      "dãy núi Hoành Sơn kết hợp với ảnh hưởng của gió mùa.",
      "dãy núi Hoàng Liên Sơn kết hợp với ảnh hưởng của biển."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Trường Sơn Nam chắn và đổi hướng các luồng gió mùa, làm mùa mưa - khô đối lập giữa hai sườn.",
    "tips": "Đáp án B: dãy núi Trường Sơn kết hợp với ảnh hưởng của gió mùa."
  },
  {
    "id": "kntt_b3_mc_12",
    "type": "multiple_choice",
    "text": "Lượng nước bốc hơi của các khu vực ở nước ta có sự khác nhau chủ yếu do tác động kết hợp của",
    "options": [
      "đặc điểm bề mặt đệm, nhiệt độ, lượng mưa và độ ẩm.",
      "thảm thực vật rừng, chế độ mưa, hướng các dãy núi.",
      "tác động của frông, số giờ nắng, vị trí gần hay xa biển.",
      "đặc điểm địa hình, góc nhập xạ, mật độ của sông ngòi."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Bốc hơi phụ thuộc nền nhiệt, độ ẩm, lượng mưa và tính chất bề mặt đệm; phương án A đầy đủ nhất.",
    "tips": "Đáp án A: đặc điểm bề mặt đệm, nhiệt độ, lượng mưa và độ ẩm."
  },
  {
    "id": "kntt_b3_mc_13",
    "type": "multiple_choice",
    "text": "Phần lãnh thổ phía Bắc nước ta có thành phần thực vật cận nhiệt chủ yếu do tác động của",
    "options": [
      "địa hình, khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh, đất đa dạng.",
      "nhiệt độ về mùa đông hạ thấp, địa hình vùng đồi núi rộng, vị trí địa lí.",
      "vị trí địa lí, địa hình, khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh.",
      "những lưu vực sông có diện tích rộng, gió mùa Đông Bắc, các núi cao."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Vị trí phía bắc, địa hình và mùa đông lạnh do gió mùa Đông Bắc tạo điều kiện cho thành phần cận nhiệt.",
    "tips": "Đáp án C: vị trí địa lí, địa hình, khí hậu nhiệt đới ẩm gió mùa có mùa đông lạnh."
  },
  {
    "id": "kntt_b3_mc_14",
    "type": "multiple_choice",
    "text": "Tính chất nhiệt đới ở miền Tây Bắc và Bắc Trung Bộ có xu hướng tăng dần từ Bắc vào Nam chủ yếu do",
    "options": [
      "hoạt động của frông lạnh, gió mùa Đông Bắc, gió Tín phong Bắc bán cầu.",
      "gió mùa Tây Nam, thời gian Mặt Trời lên thiên đỉnh, hình dạng lãnh thổ.",
      "đặc điểm địa hình, lượng bức xạ Mặt Trời, hiện tượng biến đổi khí hậu.",
      "sự thay đổi góc nhập xạ, gió phơn, ảnh hưởng của gió mùa Đông Bắc."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Từ Bắc vào Nam góc nhập xạ tăng, ảnh hưởng gió mùa Đông Bắc giảm và gió phơn góp phần làm tính nhiệt đới tăng.",
    "tips": "Đáp án D: sự thay đổi góc nhập xạ, gió phơn, ảnh hưởng của gió mùa Đông Bắc."
  },
  {
    "id": "kntt_b3_mc_15",
    "type": "multiple_choice",
    "text": "Nhiệt độ trung bình năm ở Bắc Trung Bộ cao hơn vùng núi Đông Bắc chủ yếu do",
    "options": [
      "lượng nhiệt tăng, bề mặt đệm là cát biển, lãnh thổ hẹp theo chiều ngang.",
      "gió Tây hoạt động mạnh, địa hình chủ yếu đồng bằng, vị trí xa với biển.",
      "gió mùa Đông Bắc giảm sút, góc nhập xạ tăng, gió Tây hoạt động mạnh.",
      "chịu tác động của bão, lãnh thổ trải dài, Tín phong bán cầu Bắc rất mạnh."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Bắc Trung Bộ ở vĩ độ thấp hơn, ảnh hưởng gió mùa Đông Bắc giảm, góc nhập xạ lớn hơn và chịu tác động gió Tây khô nóng.",
    "tips": "Đáp án C: gió mùa Đông Bắc giảm sút, góc nhập xạ tăng, gió Tây hoạt động mạnh."
  },
  {
    "id": "kntt_b3_mc_16",
    "type": "multiple_choice",
    "text": "Các nhân tố chủ yếu tạo nên sự khác biệt về số tháng có nhiệt độ dưới chỉ tiêu nhiệt đới giữa miền Bắc và Đông Bắc Bắc Bộ với miền Nam Trung Bộ và Nam Bộ là",
    "options": [
      "gió tây nam vào đầu mùa hạ, vị trí xa xích đạo, bão và dải hội tụ.",
      "vị trí gần ngoại chí tuyến, gió mùa đông, thời gian Mặt Trời lên thiên đỉnh.",
      "các loại gió mùa hạ, hai lần Mặt Trời lên thiên đỉnh, vị trí xa xích đạo.",
      "vị trí nội chí tuyến, gió đông bắc, frông lạnh và dải hội tụ nhiệt đới."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Khác biệt số tháng dưới ngưỡng nhiệt đới chủ yếu do vị trí gần ngoại chí tuyến ở phía Bắc, gió mùa đông và chế độ chiếu sáng.",
    "tips": "Đáp án B: vị trí gần ngoại chí tuyến, gió mùa đông, thời gian Mặt Trời lên thiên đỉnh."
  },
  {
    "id": "kntt_b3_mc_17",
    "type": "multiple_choice",
    "text": "Phần lãnh thổ phía Bắc của nước ta có biên độ nhiệt trung bình năm lớn chủ yếu do tác động của",
    "options": [
      "địa hình có các núi cao, gió mùa hạ, thời gian Mặt Trời lên thiên đỉnh.",
      "vị trí xa xích đạo, thời gian Mặt Trời lên thiên đỉnh, địa hình đa dạng.",
      "thời gian Mặt Trời lên thiên đỉnh, gió, vị trí gần vùng ngoại chí tuyến.",
      "gió tây nam, Tín phong bán cầu Bắc, thời gian Mặt Trời lên thiên đỉnh."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Phía Bắc xa xích đạo, gần ngoại chí tuyến và chịu tác động mùa đông nên chênh lệch nhiệt theo mùa lớn hơn.",
    "tips": "Đáp án C: thời gian Mặt Trời lên thiên đỉnh, gió, vị trí gần vùng ngoại chí tuyến."
  },
  {
    "id": "kntt_b3_mc_18",
    "type": "multiple_choice",
    "text": "Các vùng trên lãnh thổ nước ta khác nhau về chế độ nhiệt chủ yếu do tác động của",
    "options": [
      "bão, dải hội tụ nhiệt đới, các loại gió thổi hướng tây nam và đông bắc.",
      "gió Tây, gió mùa Đông Bắc, độ cao các dãy núi và hình dáng lãnh thổ.",
      "gió tây nam thổi vào mùa hạ, vị trí địa lí, độ cao và hướng các dãy núi.",
      "vị trí địa lí, địa hình, các loại gió và thời gian Mặt Trời lên thiên đỉnh."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Chế độ nhiệt khác nhau do tổng hợp vị trí địa lí, địa hình, các loại gió và chế độ chiếu sáng theo mùa.",
    "tips": "Đáp án D: vị trí địa lí, địa hình, các loại gió và thời gian Mặt Trời lên thiên đỉnh."
  },
  {
    "id": "kntt_b3_mc_19",
    "type": "multiple_choice",
    "text": "Phần lãnh thổ phía Nam nước ta có nền nhiệt, ẩm cao chủ yếu do tác động của",
    "options": [
      "thời gian chiếu sáng dài, gió tây nam từ Bắc Ấn Độ Dương đến, bão.",
      "vị trí trong vùng nội chí tuyến, Tín phong bán cầu Bắc, gió Tây, bão.",
      "gió mùa Tây Nam, gió mùa Đông Bắc, Mặt Trời lên thiên đỉnh, frông.",
      "vị trí ở gần xích đạo, lượng bức xạ lớn, gió hướng tây nam, dải hội tụ."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Phía Nam gần xích đạo, nhận bức xạ lớn và chịu các luồng gió nóng ẩm hướng tây nam, dải hội tụ.",
    "tips": "Đáp án D: vị trí ở gần xích đạo, lượng bức xạ lớn, gió hướng tây nam, dải hội tụ."
  },
  {
    "id": "kntt_b3_mc_20",
    "type": "multiple_choice",
    "text": "Đất mùn alit núi cao tập trung nhiều ở các đỉnh núi cao của nước ta do",
    "options": [
      "có ít loại thảm thực vật, nhiệt độ giảm, lượng mưa giảm, feralit diễn ra yếu.",
      "quá trình feralit chấm dứt, quanh năm thường có mây mù, nhiệt độ rất thấp.",
      "nhiệt độ giảm, lượng mưa tăng, quá trình feralit yếu, tích lũy mùn tăng lên.",
      "quá trình feralit diễn ra mạnh, lượng mưa lớn, nhiệt độ cao, nhiều thực vật."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Lên cao nhiệt độ giảm, ẩm tăng, feralit suy yếu và phân giải hữu cơ chậm nên mùn tích lũy mạnh.",
    "tips": "Đáp án C: nhiệt độ giảm, lượng mưa tăng, quá trình feralit yếu, tích lũy mùn tăng lên."
  },
  {
    "id": "kntt_b3_mc_21",
    "type": "multiple_choice",
    "text": "Phần lãnh thổ phía Nam nước ta nóng quanh năm chủ yếu do tác động của",
    "options": [
      "vị trí gần xích đạo, Tín phong bán cầu Bắc, gió hướng tây nam.",
      "thời gian Mặt Trời lên thiên đỉnh, gió mùa Đông Bắc, dải hội tụ.",
      "gió thổi từ cao áp Xi-bia, vị trí xa chí tuyến, áp thấp nhiệt đới.",
      "vị trí nằm trong vùng nội chí tuyến, frông, gió mùa Tây Nam."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Phần lãnh thổ phía Nam gần xích đạo, nhận nhiệt lớn quanh năm; các luồng gió chủ yếu cũng mang tính nóng.",
    "tips": "Đáp án A: vị trí gần xích đạo, Tín phong bán cầu Bắc, gió hướng tây nam."
  },
  {
    "id": "kntt_b3_tf_1",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Năm ở độ cao trung bình dưới 600 - 700 m ở miền Bắc và dưới 900 - 1000 m ở miền Nam, khu vực này trải qua mùa hè nóng với nhiệt độ trung bình trên 25°C và độ ẩm thay đổi theo mùa. Đất tại đây chủ yếu là đất phù sa ở đồng bằng và đất feralit ở vùng đồi núi thấp.",
    "statements": [
      {
        "id": "kntt_b3_tf_1_a",
        "text": "a) Đây là đặc điểm của đai cận nhiệt đới gió mùa.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_1_b",
        "text": "b) Hệ sinh thái rừng cận nhiệt đới gió mùa, rừng cận nhiệt lá rộng và lá kim chiếm ưu thế trong đai cao tự nhiên này.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_1_c",
        "text": "c) Đất feralit chiếm ưu thế ở đai này là do tác động của khí hậu nhiệt đới ẩm gió mùa cùng với địa hình đồi núi thấp chiếm diện tích lớn.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_1_d",
        "text": "d) Nhiệt độ trung bình các tháng mùa hạ ở đai cao này trên 25°C chủ yếu là do góc nhập xạ lớn và chịu ảnh hưởng của gió mùa mùa hạ.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Ngữ liệu mô tả đai nhiệt đới gió mùa, không phải đai cận nhiệt.\nb) Sai - Rừng cận nhiệt lá rộng - lá kim đặc trưng cho đai cận nhiệt trên núi, không phải đai này.\nc) Đúng - Nhiệt ẩm cao và địa hình đồi núi thấp rộng làm quá trình feralit mạnh, nên đất feralit chiếm ưu thế.\nd) Đúng - Mùa hạ có góc nhập xạ lớn và gió mùa mùa hạ nóng ẩm nên nhiệt độ trung bình thường cao."
  },
  {
    "id": "kntt_b3_tf_2",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Nước ta được chia làm ba miền tự nhiên là miền Bắc và Đông Bắc Bắc Bộ, miền Tây Bắc và Bắc Trung Bộ, miền Nam Trung Bộ và Nam Bộ. Mỗi miền tự nhiên đều có những đặc điểm riêng về địa hình, khí hậu, sông ngòi, cảnh quan,... Điều này góp phần tạo nên sự đa dạng của tự nhiên Việt Nam theo vùng miền.",
    "statements": [
      {
        "id": "kntt_b3_tf_2_a",
        "text": "a) Miền Tây Bắc và Bắc Trung Bộ là miền có địa hình cao đồ sộ bậc nhất nước ta.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_2_b",
        "text": "b) Miền Bắc và Đông Bắc Bắc Bộ có khoáng sản phong phú và đa dạng, trong đó nổi bật nhất là than đá.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_2_c",
        "text": "c) Miền Tây Bắc và Bắc Trung Bộ có mùa đông đỡ lạnh và ngắn hơn so với miền Bắc và Đông Bắc Bắc Bộ là do tác động của dãy Trường Sơn chắn gió mùa Đông Bắc.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_2_d",
        "text": "d) Miền Nam Trung Bộ và Nam Bộ có nhiệt độ cao quanh năm chủ yếu do vị trí nằm xa xích đạo nên góc nhập xạ luôn được lớn và không chịu ảnh hưởng của gió mùa Đông Bắc.",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Tây Bắc và Bắc Trung Bộ có Hoàng Liên Sơn và nhiều khối núi cao, đồ sộ bậc nhất.\nb) Đúng - Miền Bắc và Đông Bắc Bắc Bộ giàu khoáng sản, nổi bật là than ở Quảng Ninh.\nc) Sai - Giảm ảnh hưởng gió mùa Đông Bắc ở Tây Bắc chủ yếu do Hoàng Liên Sơn; nói do dãy Trường Sơn là không chính xác.\nd) Sai - Miền Nam nóng do gần xích đạo, không phải xa xích đạo."
  },
  {
    "id": "kntt_b3_tf_3",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Từ Đông sang Tây, thiên nhiên nước ta có sự phân hóa thành vùng chính: vùng biển và thềm lục địa, vùng đồng bằng, vùng đồi núi. Trong nội bộ từng vùng, thiên nhiên nước ta cũng có sự phân hóa sâu sắc.",
    "statements": [
      {
        "id": "kntt_b3_tf_3_a",
        "text": "a) Thềm lục địa của nước ta hẹp nhất ở vùng biển thuộc khu vực Bắc Trung Bộ.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_3_b",
        "text": "b) Thềm lục địa ở vùng biển phía Bắc và phía Nam rộng, nông; khu vực miền Trung hẹp và sâu.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_3_c",
        "text": "c) Thiên nhiên ở vùng núi Đông Bắc mang sắc thái của vùng có khí hậu nhiệt đới ẩm gió mùa chủ yếu do tác động của bức chắn địa hình dãy Hoàng Liên Sơn làm suy yếu ảnh hưởng của gió mùa Đông Bắc đến vùng này.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_3_d",
        "text": "d) Thiên nhiên của vùng núi cao Tây Bắc mang sắc thái của vùng có khí hậu cận nhiệt đới ẩm gió mùa chủ yếu do tác động kết hợp của độ cao địa hình và gió mùa Đông Bắc.",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Thềm lục địa hẹp nhất chủ yếu ở khu vực miền Trung, đặc biệt ven Nam Trung Bộ; quy kết \"hẹp nhất ở Bắc Trung Bộ\" không chặt.\nb) Đúng - Thềm lục địa ở vùng biển phía Bắc và phía Nam rộng, nông; khu vực miền Trung hẹp và sâu.\nc) Sai - Đông Bắc trực tiếp đón gió mùa Đông Bắc; Hoàng Liên Sơn không làm suy yếu gió Đông Bắc tại chính vùng Đông Bắc.\nd) Sai - Vùng núi cao Tây Bắc có thể đạt đai ôn đới; gió mùa Đông Bắc lại suy yếu, nên nhận định không đúng."
  },
  {
    "id": "kntt_b3_tf_4",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Biểu đồ nhiệt độ trung bình năm, nhiệt độ trung bình tháng I và tháng VII tại Hà Nội, Huế và Cà Mau năm 2024.",
    "imageUrl": "/images/geo_img_1.png",
    "statements": [
      {
        "id": "kntt_b3_tf_4_a",
        "text": "a) Nhiệt độ trung bình năm của nước ta có xu hướng tăng dần từ Bắc vào Nam.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_4_b",
        "text": "b) Hà Nội có nhiệt độ trung bình năm cao hơn Huế chủ yếu là do ảnh hưởng của gió mùa Đông Bắc và độ cao địa hình.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_4_c",
        "text": "c) Nhiệt độ tháng 7 ở Hà Nội cao hơn Cà Mau chủ yếu là do chịu ảnh hưởng mạnh của gió phơn Tây Nam.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_4_d",
        "text": "d) Cà Mau có nhiệt độ trung bình tháng 1 cao nhất trong ba địa điểm chủ yếu là do vị trí nằm gần xích đạo và không chịu ảnh hưởng của gió mùa Đông Bắc.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Số liệu cho thấy nhiệt độ trung bình năm tăng rõ từ Hà Nội qua Huế đến Cà Mau.\nb) Sai - Hà Nội không có nhiệt độ trung bình năm cao hơn Huế; gió mùa Đông Bắc còn làm Hà Nội lạnh hơn.\nc) Sai - Nhiệt tháng 7 cao ở Bắc và Trung còn do chế độ bức xạ và hoàn lưu; không thể quy chủ yếu cho gió phơn ở Hà Nội.\nd) Đúng - Cà Mau gần xích đạo và hầu như không chịu gió mùa Đông Bắc nên tháng 1 ấm nhất."
  },
  {
    "id": "kntt_b3_tf_5",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Biểu đồ lưu lượng dòng chảy trung bình các tháng của sông Ba và sông Đồng Nai năm 2024.",
    "imageUrl": "/images/geo_img_2.png",
    "statements": [
      {
        "id": "kntt_b3_tf_5_a",
        "text": "a) Mùa lũ của sông Ba đến sớm hơn sông Đồng Nai.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_5_b",
        "text": "b) Tổng lưu lượng dòng chảy của sông Đồng Nai lớn hơn sông Ba.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_5_c",
        "text": "c) Lưu lượng dòng chảy của sông Đồng Nai cao nhất là tháng 8, thấp nhất là tháng 3.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_5_d",
        "text": "d) Lưu lượng dòng chảy của sông Đồng Nai có 8 tháng cao hơn lưu lượng dòng chảy của sông Ba.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Sông Ba có lũ tập trung muộn vào thu - đông, nên không đến sớm hơn sông Đồng Nai.\nb) Đúng - Cộng 12 tháng cho thấy tổng lưu lượng sông Đồng Nai lớn hơn sông Ba.\nc) Đúng - Sông Đồng Nai cao nhất tháng 8 (1 345 m³/s) và thấp nhất tháng 3 (48,4 m³/s).\nd) Đúng - So sánh từng tháng, sông Đồng Nai lớn hơn sông Ba trong 8 tháng (III-X)."
  },
  {
    "id": "kntt_b3_tf_6",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Thiên nhiên nước ta có sự phân hoá theo chiều bắc – nam, thể hiện rõ nhất ở chế độ nhiệt. Theo số liệu quan trắc trung bình nhiều năm, nhiệt độ trung bình tháng I và tháng VII của Hà Nội lần lượt là 16,4°C và 28,9°C; của Huế là 19,7°C và 29,4°C; của TP. Hồ Chí Minh là 25,8°C và 27,1°C.",
    "statements": [
      {
        "id": "kntt_b3_tf_6_a",
        "text": "a) Chênh lệch nhiệt độ giữa tháng VII và tháng I ở Huế lớn hơn ở Hà Nội.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_6_b",
        "text": "b) Nhiệt độ tháng I tăng dần từ Hà Nội vào TP. Hồ Chí Minh chủ yếu do càng vào nam càng gần Xích đạo và ảnh hưởng của gió mùa Đông Bắc giảm dần.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_6_c",
        "text": "c) Tháng VII, nhiệt độ ở Hà Nội và Huế cao hơn TP. Hồ Chí Minh, chứng tỏ càng ra bắc, lượng bức xạ Mặt Trời nhận được trong năm càng lớn.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_6_d",
        "text": "d) Biên độ nhiệt năm ở TP. Hồ Chí Minh nhỏ nhất chủ yếu do nhiệt độ tháng VII thấp hơn Hà Nội và Huế.",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Huế: 29,4-19,7=9,7°C; Hà Nội: 28,9-16,4=12,5°C; Huế không lớn hơn Hà Nội.\nb) Đúng - Tháng 1 ấm dần về phía Nam do gần xích đạo hơn và gió mùa Đông Bắc suy yếu.\nc) Sai - Nhiệt tháng 7 không phản ánh tổng bức xạ cả năm; càng ra Bắc không có nghĩa bức xạ năm càng lớn.\nd) Sai - Biên độ nhiệt nhỏ ở TP.HCM chủ yếu do vị trí gần xích đạo, biến thiên bức xạ theo mùa nhỏ và ít chịu gió mùa Đông Bắc."
  },
  {
    "id": "kntt_b3_tf_7",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Dãy Hoàng Liên Sơn với đỉnh Phan-xi-păng cao 3 147 m là nơi thể hiện rõ nét sự phân hoá thiên nhiên theo độ cao ở nước ta. Từ chân núi lên đỉnh, các thành phần khí hậu, đất và sinh vật thay đổi rõ rệt, hình thành các đai cao với những đặc trưng riêng.",
    "statements": [
      {
        "id": "kntt_b3_tf_7_a",
        "text": "a) Đoạn thông tin trên thể hiện sự phân hoá thiên nhiên theo độ cao, là biểu hiện của quy luật phi địa đới.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_7_b",
        "text": "b) Nhìn chung, đai cận nhiệt đới gió mùa trên núi có khí hậu mát mẻ, chỉ có 1 – 2 tháng nhiệt độ trung bình trên 25°C vào mùa hạ.",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_7_c",
        "text": "c) Từ độ cao 1 600 – 1 700 m trở lên, đất mùn hình thành chủ yếu do nhiệt độ thấp làm chất hữu cơ phân giải chậm, dù lượng mưa và độ ẩm ở đây lớn hơn vùng chân núi.",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_7_d",
        "text": "d) Ở độ cao 800 m, Hoàng Liên Sơn đã thuộc đai cận nhiệt đới gió mùa trên núi, còn Tây Nguyên vẫn thuộc đai nhiệt đới gió mùa, chủ yếu do khác biệt về vĩ độ chứ không phải độ cao của núi.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Phân hóa theo độ cao là biểu hiện của quy luật phi địa đới.\nb) Sai - Đai cận nhiệt trên núi có khí hậu mát; nhìn chung không có tháng nhiệt độ trung bình trên 25°C.\nc) Đúng - Từ khoảng 1 600-1 700 m trở lên, nhiệt thấp làm phân giải hữu cơ chậm, đất mùn phát triển.\nd) Đúng - Cùng độ cao 800 m, ngưỡng đai cao khác Bắc - Nam do nền nhiệt theo vĩ độ khác nhau: miền Bắc vào đai cận nhiệt sớm hơn miền Nam."
  },
  {
    "id": "kntt_b3_tf_8",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Địa hình của miền Tây Bắc và Bắc Trung Bộ gồm núi, cao nguyên, sơn nguyên, đồng bằng ven biển,... Đặc trưng khí hậu của miền là sự giảm sút ảnh hưởng của gió mùa Đông Bắc, nhiệt độ trung bình năm tăng dần và biên độ nhiệt độ năm giảm từ bắc vào nam. Bắc Trung Bộ chịu tác động mạnh của gió Tây khô nóng vào nửa đầu mùa hạ. Sinh vật phổ biến trong miền là các loài nhiệt đới, ngoài ra còn có sinh vật cận nhiệt và ôn đới.a) Sự xuất hiện của thành phần loài sinh vật ôn đới trong miền chủ yếu do tác động của hướng địa hình, gió đông bắc và vị trí xa chí tuyến.b) Gió Tây khô nóng hoạt động mạnh ở Bắc Trung Bộ vào nửa đầu mùa hạ do Tín phong bán cầu Nam kết hợp với dãy Trường Sơn Bắc.c) Miền Tây Bắc và Bắc Trung Bộ có địa hình đa dạng.d) Sự phân hóa đa dạng của thiên nhiên trong miền tạo thuận lợi chủ yếu để phát triển sản xuất quanh năm, thâm canh, tăng vụ, hình thành các vùng chuyên canh quy mô lớn.",
    "statements": [
      {
        "id": "kntt_b3_tf_8_a",
        "text": "a) Ý a",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_8_b",
        "text": "b) Ý b",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_8_c",
        "text": "c) Ý c",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_8_d",
        "text": "d) Ý d",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Sinh vật ôn đới trong miền chủ yếu gắn với độ cao địa hình, không chủ yếu do hướng địa hình và vị trí xa chí tuyến.\nb) Sai - Gió Tây khô nóng ở Bắc Trung Bộ chủ yếu do gió mùa Tây Nam vượt Trường Sơn Bắc gây hiệu ứng phơn.\nc) Đúng - Miền có núi, cao nguyên, sơn nguyên, đồng bằng ven biển nên địa hình đa dạng.\nd) Sai - Phân hóa tự nhiên chủ yếu tạo khả năng đa dạng hóa sản xuất; không chủ yếu để thâm canh, tăng vụ và vùng chuyên canh quy mô lớn."
  },
  {
    "id": "kntt_b3_tf_9",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Địa hình của miền Nam Trung Bộ và Nam Bộ gồm các khối núi cổ, cao nguyên, đồng bằng châu thổ, đồng bằng ven biển,... Miền có khí hậu cận xích đạo gió mùa, chế độ mưa khác nhau giữa Đông Trường Sơn và cao nguyên Trung Bộ. Sinh vật phổ biến trong miền là các loài nhiệt đới và xích đạo thuộc đới rừng cận xích đạo gió mùa.a) Sinh vật trong miền phổ biến là các loài nhiệt đới và xích đạo do tác động chủ yếu của địa hình, vị trí gần xích đạo và các dòng biển.b) Miền Nam Trung Bộ và Nam Bộ có địa hình đa dạng.c) Cực Nam Trung Bộ có lượng mưa ít, chủ yếu do chịu tác động mạnh của gió Tây khô nóng và Tín phong bán cầu Bắc.d) Cao nguyên Trung Bộ có mùa khô kéo dài gây khó khăn chủ yếu cho hoạt động giao thông, xây dựng, du lịch và khai thác khoáng sản.",
    "statements": [
      {
        "id": "kntt_b3_tf_9_a",
        "text": "a) Ý a",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_9_b",
        "text": "b) Ý b",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_9_c",
        "text": "c) Ý c",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_9_d",
        "text": "d) Ý d",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Thành phần nhiệt đới - xích đạo chủ yếu do vị trí gần xích đạo và khí hậu cận xích đạo; địa hình và dòng biển không phải nguyên nhân chủ yếu.\nb) Đúng - Miền có khối núi cổ, cao nguyên, đồng bằng châu thổ và đồng bằng ven biển nên địa hình đa dạng.\nc) Sai - Cực Nam Trung Bộ khô hạn chủ yếu do vị trí khuất gió, Tín phong và đặc điểm địa hình; không chủ yếu do gió Tây khô nóng.\nd) Sai - Mùa khô cao nguyên Trung Bộ gây khó khăn lớn nhất cho nước tưới, sản xuất nông - lâm nghiệp và nguy cơ cháy rừng, không phải chủ yếu cho giao thông/xây dựng/du lịch/khai khoáng."
  },
  {
    "id": "kntt_b3_tf_10",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Thiên nhiên nước ta phân hóa đa dạng theo Đông – Tây. Vùng biển và thềm lục địa có diện tích rộng, lượng nhiệt – ẩm dồi dào. Vùng đồng bằng có địa hình thấp, khá bằng phẳng; khí hậu có tính chất nhiệt đới ẩm gió mùa. Vùng đồi núi chiếm phần lớn diện tích đất liền, chủ yếu là đồi núi thấp; khí hậu phân hóa rõ rệt, tạo nên sự khác biệt giữa vùng núi Đông Bắc với Tây Bắc, giữa Đông Trường Sơn với Tây Nguyên.a) Vùng đồi núi phân bố chủ yếu ở phía tây và tây bắc của nước ta.b) Sự khác biệt về khí hậu giữa vùng núi Đông Bắc với Tây Bắc chủ yếu do tác động của hướng địa hình kết hợp với dải hội tụ nhiệt đới và gió đông nam.c) Vùng đồng bằng ven biển nước ta có địa hình thấp, khá bằng phẳng do thường xuyên chịu tác động trực tiếp từ biển và vùng đồi núi liền kề.d) Sự phân hóa của khí hậu theo Đông – Tây tạo thuận lợi chủ yếu để nước ta đổi mới cơ cấu cây trồng, nâng cao chất lượng nông sản đặc sản và phát triển nền nông nghiệp xanh.",
    "statements": [
      {
        "id": "kntt_b3_tf_10_a",
        "text": "a) Ý a",
        "isTrue": true
      },
      {
        "id": "kntt_b3_tf_10_b",
        "text": "b) Ý b",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_10_c",
        "text": "c) Ý c",
        "isTrue": false
      },
      {
        "id": "kntt_b3_tf_10_d",
        "text": "d) Ý d",
        "isTrue": false
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Đồi núi chiếm phần lớn diện tích và tập trung chủ yếu ở phía tây, tây bắc so với dải đồng bằng ven biển phía đông.\nb) Sai - Khác biệt Đông Bắc - Tây Bắc chủ yếu do gió mùa Đông Bắc kết hợp hướng, độ cao địa hình, không do dải hội tụ và gió đông nam.\nc) Sai - Đồng bằng hình thành do bồi tụ sông - biển và quan hệ với đồi núi; phát biểu quy nguyên nhân trực tiếp như trên là chưa đúng.\nd) Sai - Phân hóa khí hậu Đông - Tây tạo thuận lợi trước hết cho đa dạng hóa cơ cấu cây trồng, vật nuôi và mùa vụ; các mục tiêu \"nông nghiệp xanh\" không phải hệ quả chủ yếu trực tiếp."
  },
  {
    "id": "kntt_b3_sa_1",
    "type": "short_answer",
    "text": "Biết dãy núi Tây Côn Lĩnh có độ cao 2428 m, nhiệt độ tại chân núi sườn đón gió là 25°C. Tính nhiệt độ tại chân núi sườn khuất gió trong cùng thời điểm đó. (Làm tròn kết quả đến chữ số thập phân thứ nhất của °C).\nTrả lời: ............................................................",
    "correctAnswer": "34,7",
    "unit": "°C",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Độ cao 2 428 m tương ứng 24,28 lần 100 m. Không khí lên sườn đón gió giảm 0,6°C/100 m và xuống sườn khuất tăng 1,0°C/100 m, nên chênh giữa hai chân núi = 24,28 × (1,0-0,6) = 9,712°C. Nhiệt độ chân sườn khuất = 25 + 9,712 = 34,712°C ≈ 34,7°C.",
    "tips": "Đáp số: 34,7°C"
  },
  {
    "id": "kntt_b3_sa_2",
    "type": "short_answer",
    "text": "Theo quy luật đai cao, cứ lên cao 100 m thì nhiệt độ không khí ở sườn đón gió giảm 0,6°C. Biết đỉnh núi Pu Si Lung cao 3083 m, nhiệt độ không khí tại độ cao 2345 m ở sườn đón gió là 12°C. Hãy cho biết trong cùng thời điểm đó, nhiệt độ tại chân núi ở sườn đón gió của núi này là bao nhiêu °C? (làm tròn kết quả đến chữ số thập phân thứ nhất).\nTrả lời: ............................................................",
    "correctAnswer": "26,1",
    "unit": "°C",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Chênh cao từ 2 345 m xuống chân núi: 2 345 m = 23,45 × 100 m. Xuống thấp ở cùng sườn đón gió, nhiệt độ tăng 0,6°C/100 m: 23,45 × 0,6 = 14,07°C. Nhiệt độ chân núi = 12 + 14,07 = 26,07°C ≈ 26,1°C.",
    "tips": "Đáp số: 26,1°C"
  },
  {
    "id": "kntt_b3_sa_3",
    "type": "short_answer",
    "text": "Biết trên đỉnh núi Ngọc Linh cao 2598 m đang có nhiệt độ là 10,5°C thì trong cùng thời điểm đó ở độ cao 535 m tại sườn đón gió nhiệt độ sẽ là bao nhiêu °C? (làm tròn kết quả đến chữ số thập phân thứ nhất).\nTrả lời: ............................................................",
    "correctAnswer": "22,9",
    "unit": "°C",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Chênh cao: 2 598 - 535 = 2 063 m. Xuống 2 063 m ở sườn đón gió, nhiệt độ tăng 2 063/100 × 0,6 = 12,378°C. Nhiệt độ tại 535 m = 10,5 + 12,378 = 22,878°C ≈ 22,9°C.",
    "tips": "Đáp số: 22,9°C"
  },
  {
    "id": "kntt_b3_sa_4",
    "type": "short_answer",
    "text": "Cho bảng số liệu lưu lượng dòng chảy trung bình các tháng của sông Ba và sông Đồng Nai năm 2024. Dựa vào bảng số liệu trên, hãy cho biết tổng lượng dòng chảy của sông Đồng Nai gấp mấy lần sông Ba? (làm tròn đến chữ số thập phân thứ nhất).\nTrả lời: ............................................................",
    "context": "| Tháng | I | II | III | IV | V | VI | VII | VIII | IX | X | XI | XII |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Sông Ba | 129 | 77,1 | 47,7 | 44,9 | 85 | 170 | 155 | 250 | 366 | 682 | 935 | 332 |\n| Sông Đồng Nai | 103 | 66,2 | 48,4 | 59,8 | 127 | 417 | 751 | 1345 | 1317 | 1279 | 594 | 239 |",
    "correctAnswer": "1,9",
    "unit": "lần",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Tổng 12 tháng sông Ba = 3 273,7 m³/s (tổng các trị số tháng). Tổng 12 tháng sông Đồng Nai = 6 346,4 m³/s. Tỉ số = 6 346,4 / 3 273,7 = 1,9386 ≈ 1,9 lần.",
    "tips": "Đáp số: 1,9 lần"
  },
  {
    "id": "kntt_b3_sa_5",
    "type": "short_answer",
    "text": "Cho bảng số liệu nhiệt độ trung bình các tháng của Hà Nội và Cà Mau năm 2024. Dựa vào bảng số liệu trên, hãy cho biết nhiệt độ trung bình năm 2024 của Hà Nội thấp hơn Cà Mau bao nhiêu °C? (làm tròn đến một chữ số thập phân).\nTrả lời: ............................................................",
    "context": "| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Hà Nội (Láng) | 18,4 | 19,6 | 22,1 | 28,3 | 28,8 | 30,9 | 30,4 | 30,4 | 29,2 | 27,6 | 25,2 | 19,6 |\n| Cà Mau | 27,2 | 28,0 | 28,9 | 30,5 | 30,2 | 29,3 | 28,0 | 28,6 | 28,6 | 29,0 | 28,6 | 27,1 |",
    "correctAnswer": "2,8",
    "unit": "°C",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Nhiệt độ trung bình năm Hà Nội = 310,5/12 = 25,875°C ≈ 25,9°C. Nhiệt độ trung bình năm Cà Mau = 344,0/12 = 28,6667°C ≈ 28,7°C. Chênh lệch = 28,6667 - 25,875 = 2,7917°C ≈ 2,8°C.",
    "tips": "Đáp số: 2,8°C"
  },
  {
    "id": "kntt_b3_sa_6",
    "type": "short_answer",
    "text": "Cho bảng số liệu:\nNhiệt độ không khí trung bình các tháng năm 2023 tại trạm quan trắc Hà Nội (Láng) và Huế\n(Đơn vị: °C)\n(Nguồn: Cục Thống kê, 2025)\nCăn cứ vào bảng số liệu trên, hãy cho biết biên độ nhiệt độ năm 2023 tại Hà Nội (Láng) lớn hơn Huế bao nhiêu °C (làm tròn kết quả đến một chữ số thập phân).\nTrả lời: ............................................................",
    "context": "| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| Hà Nội (Láng) | 18,2 | 20,7 | 22,7 | 25,5 | 29,5 | 30,4 | 31,5 | 29,8 | 29,1 | 27,8 | 24,4 | 19,8 |\n| Huế | 19 | 22,2 | 23,5 | 27,4 | 28,9 | 29,9 | 30,1 | 30,4 | 28,1 | 26 | 24,6 | 22,1 |",
    "correctAnswer": "1,9",
    "unit": "°C",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Biên độ Hà Nội = 31,5 - 18,2 = 13,3°C. Biên độ Huế = 30,4 - 19,0 = 11,4°C. Hà Nội lớn hơn = 13,3 - 11,4 = 1,9°C.",
    "tips": "Đáp số: 1,9°C"
  },
  {
    "id": "kntt_b3_sa_7",
    "type": "short_answer",
    "text": "Một dãy núi với đỉnh cao 2 852 m có hoạt động của gió phơn. Hãy cho biết tại độ cao 189 m, chênh lệch nhiệt độ giữa sườn khuất gió với sườn đón gió là bao nhiêu °C (làm tròn kết quả đến một chữ số thập phân).Trả lời: ............................................................",
    "correctAnswer": "10,7",
    "unit": "°C",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Chênh cao từ điểm 189 m đến đỉnh: 2 852 - 189 = 2 663 m. Chênh nhiệt hai sườn ở cùng độ cao do hiệu ứng phơn = 2 663/100 × (1,0-0,6) = 10,652°C. Làm tròn một chữ số thập phân: 10,7°C.",
    "tips": "Đáp số: 10,7°C"
  },
  {
    "id": "kntt_b3_sa_8",
    "type": "short_answer",
    "text": "Một dãy núi với đỉnh cao 2 711 m có hoạt động của gió phơn. Hãy cho biết tại độ cao 198 m, chênh lệch nhiệt độ giữa sườn khuất gió với sườn đón gió là bao nhiêu °C (làm tròn kết quả đến một chữ số thập phân).Trả lời: ............................................................",
    "correctAnswer": "10,1",
    "unit": "°C",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Chênh cao: 2 711 - 198 = 2 513 m. Chênh nhiệt = 2 513/100 × 0,4 = 10,052°C. Làm tròn: 10,1°C.",
    "tips": "Đáp số: 10,1°C"
  },
  {
    "id": "kntt_b3_sa_9",
    "type": "short_answer",
    "text": "Một dãy núi có hoạt động của gió phơn. Tại điểm A của sườn đón gió có nhiệt độ là 30,5°C, tại điểm B của sườn khuất gió (cùng độ cao với điểm A) có nhiệt độ là 39,6°C. Hãy tính chênh lệch độ cao của đỉnh núi so với điểm B (đơn vị: mét, lấy kết quả đến hàng đơn vị).Trả lời: ............................................................",
    "correctAnswer": "2275",
    "unit": "m",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 3: Sự phân hoá đa dạng của thiên nhiên",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Chênh nhiệt giữa hai điểm cùng độ cao: 39,6 - 30,5 = 9,1°C. Hiệu suất chênh do phơn giữa hai sườn là 1,0 - 0,6 = 0,4°C/100 m. Chênh cao đỉnh so với điểm B = 9,1/0,4 × 100 = 2 275 m.",
    "tips": "Đáp số: 2 275 m"
  },
  {
    "id": "kntt_b5_mc_1",
    "type": "multiple_choice",
    "text": "Vấn đề đặt ra đối với hoạt động chế biến lâm sản ở nước ta là",
    "options": [
      "tích cực ngăn chặn nạn chặt phá rừng tự nhiên.",
      "tăng cường giao đất, giao rừng cho người dân.",
      "đẩy mạnh chế biến, hạn chế xuất khẩu gỗ tròn.",
      "khai thác thật hợp lí đi đôi với trồng rừng mới."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Chế biến lâm sản cần tăng chế biến sâu, nâng giá trị và hạn chế xuất khẩu gỗ tròn để sử dụng tài nguyên hiệu quả.",
    "tips": "Đáp án C: đẩy mạnh chế biến, hạn chế xuất khẩu gỗ tròn."
  },
  {
    "id": "kntt_b5_mc_2",
    "type": "multiple_choice",
    "text": "Biện pháp chủ yếu để bảo vệ đất ở vùng đồi núi nước ta là",
    "options": [
      "cải tạo đất hoang, đồi trọc, đẩy mạnh thâm canh, quy hoạch tốt việc sử dụng đất đai.",
      "giao đất, giao rừng cho người dân, phát triển thủy lợi kết hợp thủy điện, trồng cây theo băng.",
      "duy trì, phát triển diện tích rừng, trồng rừng trên đồi núi trọc, sử dụng chế phẩm sinh học.",
      "tăng diện tích rừng, canh tác đúng kĩ thuật trên đất dốc, tổ chức định canh, định cư."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Bảo vệ đất dốc phải kết hợp tăng rừng, canh tác đúng kĩ thuật theo đường đồng mức/băng và ổn định dân cư.",
    "tips": "Đáp án D: tăng diện tích rừng, canh tác đúng kĩ thuật trên đất dốc, tổ chức định canh, định cư."
  },
  {
    "id": "kntt_b5_mc_3",
    "type": "multiple_choice",
    "text": "Ở vùng đồi núi nước ta, biểu hiện của sự suy thoái tài nguyên đất là",
    "options": [
      "nhiễm phèn.",
      "nhiễm mặn.",
      "giảm độ phì.",
      "ngập úng."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Ở miền núi, xói mòn - rửa trôi làm đất giảm độ phì; phèn, mặn, ngập úng đặc trưng hơn ở đồng bằng.",
    "tips": "Đáp án C: giảm độ phì."
  },
  {
    "id": "kntt_b5_mc_4",
    "type": "multiple_choice",
    "text": "Biện pháp tăng độ phì cho đất nông nghiệp ở đồng bằng nước ta là",
    "options": [
      "làm ruộng bậc thang.",
      "bón phân hữu cơ.",
      "đào hố vẩy cá.",
      "trồng cây theo băng."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Bón phân hữu cơ bổ sung mùn, chất dinh dưỡng và cải thiện cấu trúc đất đồng bằng.",
    "tips": "Đáp án B: bón phân hữu cơ."
  },
  {
    "id": "kntt_b5_mc_5",
    "type": "multiple_choice",
    "text": "Biện pháp nào sau đây làm giảm diện tích đất trống, đồi trọc ở nước ta hiện nay?",
    "options": [
      "Đẩy mạnh tăng vụ.",
      "Khai thác lâm sản.",
      "Bón phân hữu cơ.",
      "Chú trọng trồng rừng."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Trồng rừng làm tăng lớp phủ thực vật, trực tiếp thu hẹp đất trống đồi trọc.",
    "tips": "Đáp án D: Chú trọng trồng rừng."
  },
  {
    "id": "kntt_b5_mc_6",
    "type": "multiple_choice",
    "text": "Tài nguyên đất ở vùng đồi núi nước ta dễ bị suy thoái là do",
    "options": [
      "mưa theo mùa, địa hình đồi thấp, vỏ phong hóa dày.",
      "canh tác không hợp lí, địa hình núi cao, lượng mưa ít.",
      "địa hình dốc, mưa lớn tập trung, mất lớp phủ thực vật.",
      "lớp phủ thực vật mỏng, mùa khô kéo dài, nhiệt độ cao."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Địa hình dốc, mưa lớn tập trung và mất lớp phủ thực vật làm xói mòn, rửa trôi mạnh.",
    "tips": "Đáp án C: địa hình dốc, mưa lớn tập trung, mất lớp phủ thực vật."
  },
  {
    "id": "kntt_b5_mc_7",
    "type": "multiple_choice",
    "text": "Ô nhiễm đất ở nước ta là biểu hiện của",
    "options": [
      "suy giảm tài nguyên đất.",
      "đất bị nhiễm mặn, phèn.",
      "xói mòn đất ở nhiều nơi.",
      "hoang mạc hóa đất đai."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Ô nhiễm đất là một biểu hiện của suy giảm tài nguyên đất.",
    "tips": "Đáp án A: suy giảm tài nguyên đất."
  },
  {
    "id": "kntt_b5_mc_8",
    "type": "multiple_choice",
    "text": "Yếu tố chủ yếu gây suy giảm tài nguyên đất ở nước ta hiện nay là",
    "options": [
      "thiên tai, biến đổi khí hậu, nước biển dâng.",
      "mất rừng, lạm dụng hóa chất và chất thải.",
      "địa hình dốc, mưa lớn tập trung theo mùa.",
      "khai thác khoáng sản, xâm nhập mặn sâu."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Mất rừng, lạm dụng hóa chất nông nghiệp và chất thải là các tác nhân trực tiếp, phổ biến làm suy giảm đất.",
    "tips": "Đáp án B: mất rừng, lạm dụng hóa chất và chất thải."
  },
  {
    "id": "kntt_b5_mc_9",
    "type": "multiple_choice",
    "text": "Nguồn nước mặt ở nước ta thường thiếu hụt vào mùa khô và khó chủ động trong khai thác chủ yếu do",
    "options": [
      "lãnh thổ hẹp ngang, ít các hệ thống sông lớn, nguồn nước sông bị ô nhiễm.",
      "sông phân bố không đều, nhiều sông ngắn và dốc, mưa tập trung theo mùa.",
      "có một mùa khô kéo dài, lượng bốc hơi lớn, ảnh hưởng của biến đổi khí hậu.",
      "mưa phân hóa theo mùa, nhiều nước từ ngoài lãnh thổ, nhu cầu tăng nhanh."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Mưa phân mùa làm nước thiếu mùa khô; phần đáng kể nguồn nước từ ngoài lãnh thổ và nhu cầu tăng làm khai thác khó chủ động.",
    "tips": "Đáp án D: mưa phân hóa theo mùa, nhiều nước từ ngoài lãnh thổ, nhu cầu tăng nhanh."
  },
  {
    "id": "kntt_b5_mc_10",
    "type": "multiple_choice",
    "text": "Diện tích đất bị nhiễm mặn ở Đồng bằng sông Cửu Long có xu hướng mở rộng chủ yếu do",
    "options": [
      "nước biển dâng, dòng chảy thượng nguồn suy giảm, mùa khô sâu sắc.",
      "mùa khô kéo dài, kênh rạch thưa thớt, khai thác nước ngầm quá mức.",
      "lượng nước sông Mê Công về giảm, thủy triều yếu, đất phèn rộng lớn.",
      "địa hình thấp trũng, mực nước biển dâng, lũ thượng nguồn về nhiều."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Nước biển dâng, giảm dòng chảy thượng nguồn và mùa khô sâu sắc làm ranh mặn xâm nhập sâu hơn.",
    "tips": "Đáp án A: nước biển dâng, dòng chảy thượng nguồn suy giảm, mùa khô sâu sắc."
  },
  {
    "id": "kntt_b5_mc_11",
    "type": "multiple_choice",
    "text": "Phát biểu nào sau đây đúng với tài nguyên rừng của nước ta hiện nay?",
    "options": [
      "Rừng giàu chiếm tỉ lệ lớn.",
      "Diện tích rừng trồng thu hẹp.",
      "Độ che phủ rừng giảm nhanh.",
      "Chất lượng rừng chưa phục hồi."
    ],
    "correctAnswerIndex": 3,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Diện tích và độ che phủ có thể tăng nhưng rừng giàu còn ít; chất lượng rừng tự nhiên chưa phục hồi tương xứng.",
    "tips": "Đáp án D: Chất lượng rừng chưa phục hồi."
  },
  {
    "id": "kntt_b5_tf_1",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Trong những thập kỷ gần đây, nông nghiệp Việt Nam có bước phát triển mạnh mẽ... Tuy nhiên, nông nghiệp nước ta đang đứng trước những thách thức không nhỏ đó là: vấn đề ô nhiễm môi trường, đất đai bạc màu, suy giảm đa dạng sinh học...\na) Canh tác hữu cơ sẽ cải thiện và duy trì cảnh quan tự nhiên và hệ sinh thái nông nghiệp; tránh việc khai thác quá mức và gây ô nhiễm cho các nguồn lực tự nhiên; giảm thiểu việc sử dụng năng lượng và các nguồn lực không thể tái sinh; sản xuất thực phẩm có chất lượng, ít gây độc hại.\nb) Nông nghiệp hữu cơ là một hình thức canh tác nông nghiệp tránh hoặc loại bỏ phần lớn việc sử dụng phân bón tổng hợp, chế phẩm sinh học, thuốc trừ sâu, các chất điều tiết tăng trưởng của cây trồng và các chất phụ gia trong thức ăn gia súc.\nc) Vai trò của nông nghiệp hữu cơ, dù cho trong canh tác, chế biến, phân phối hay tiêu dùng, là nhằm mục đích chủ yếu duy trì năng suất và doanh thu cho các đơn vị sản xuất.\nd) Người tiêu dùng ngày càng chọn sản phẩm nông nghiệp hữu cơ vì trong sản phẩm này gần như không có dư lượng thuốc trừ sâu và chất kích thích tăng trưởng.",
    "statements": [
      {
        "id": "kntt_b5_tf_1_a",
        "text": "a) Canh tác hữu cơ sẽ cải thiện và duy trì cảnh quan tự nhiên và hệ sinh thái nông nghiệp; tránh việc khai thác quá mức và gây ô nhiễm cho các nguồn lực tự nhiên; giảm thiểu việc sử dụng năng lượng và các nguồn lực không thể tái sinh; sản xuất thực phẩm có chất lượng, ít gây độc hại.",
        "isTrue": true
      },
      {
        "id": "kntt_b5_tf_1_b",
        "text": "b) Nông nghiệp hữu cơ là một hình thức canh tác nông nghiệp tránh hoặc loại bỏ phần lớn việc sử dụng phân bón tổng hợp, chế phẩm sinh học, thuốc trừ sâu, các chất điều tiết tăng trưởng của cây trồng và các chất phụ gia trong thức ăn gia súc.",
        "isTrue": false
      },
      {
        "id": "kntt_b5_tf_1_c",
        "text": "c) Vai trò của nông nghiệp hữu cơ, dù cho trong canh tác, chế biến, phân phối hay tiêu dùng, là nhằm mục đích chủ yếu duy trì năng suất và doanh thu cho các đơn vị sản xuất.",
        "isTrue": false
      },
      {
        "id": "kntt_b5_tf_1_d",
        "text": "d) Người tiêu dùng ngày càng chọn sản phẩm nông nghiệp hữu cơ vì trong sản phẩm này gần như không có dư lượng thuốc trừ sâu và chất kích thích tăng trưởng.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Đúng - Canh tác hữu cơ hướng tới bảo vệ hệ sinh thái, hạn chế khai thác quá mức và giảm đầu vào hóa học.\nb) Sai - Nông nghiệp hữu cơ không loại bỏ \"chế phẩm sinh học\"; ngược lại có thể sử dụng chế phẩm sinh học phù hợp tiêu chuẩn.\nc) Sai - Mục tiêu cốt lõi còn gồm sức khỏe, sinh thái và tính bền vững, không chủ yếu là duy trì năng suất và doanh thu.\nd) Đúng - Sản phẩm nông nghiệp hữu cơ hạn chế sử dụng hóa chất tổng hợp nên thường có dư lượng thuốc bảo vệ thực vật và chất kích thích tăng trưởng rất thấp."
  },
  {
    "id": "kntt_b5_tf_2",
    "type": "true_false",
    "text": "Dựa vào thông tin sau, hãy xác định các nhận định dưới đây là Đúng hay Sai:",
    "context": "Những năm gần đây, diện tích rừng ở nước ta có xu hướng tăng, tỉ lệ che phủ rừng đạt khoảng 42%. Rừng có vai trò quan trọng trong bảo vệ môi trường sinh thái, giữ đất, giữ nước, điều hoà khí hậu và gắn liền với sinh kế của hàng triệu người dân miền núi. Bảo vệ và phát triển rừng bền vững là một trong những nhiệm vụ trọng tâm của nước ta hiện nay.",
    "statements": [
      {
        "id": "kntt_b5_tf_2_a",
        "text": "a) Theo mục đích sử dụng, rừng ở nước ta được chia thành rừng tự nhiên và rừng trồng.",
        "isTrue": false
      },
      {
        "id": "kntt_b5_tf_2_b",
        "text": "b) Giao đất, giao rừng cho người dân góp phần nâng cao hiệu quả bảo vệ rừng, nhất là rừng đặc dụng, do gắn quyền lợi với trách nhiệm của người dân.",
        "isTrue": false
      },
      {
        "id": "kntt_b5_tf_2_c",
        "text": "c) Tỉ lệ che phủ rừng tăng nhưng diện tích rừng giàu vẫn ít, chứng tỏ chỉ tiêu này chưa phản ánh đầy đủ chất lượng tài nguyên rừng.",
        "isTrue": true
      },
      {
        "id": "kntt_b5_tf_2_d",
        "text": "d) Bảo vệ rừng phòng hộ đầu nguồn không chỉ giảm lũ quét ở miền núi mà còn góp phần hạn chế xâm nhập mặn ở vùng hạ lưu vào mùa khô.",
        "isTrue": true
      }
    ],
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "a) Sai - Theo mục đích sử dụng, rừng chia thành rừng đặc dụng, rừng phòng hộ, rừng sản xuất; \"rừng tự nhiên/rừng trồng\" là phân loại theo nguồn gốc hình thành.\nb) Sai - Giao đất, giao rừng có thể nâng hiệu quả bảo vệ, nhưng nói \"nhất là rừng đặc dụng\" là không chuẩn vì rừng đặc dụng chủ yếu do ban quản lí/tổ chức quản lí theo chế độ riêng.\nc) Đúng - Tỉ lệ che phủ chỉ phản ánh mức độ phủ rừng, không phản ánh đầy đủ chất lượng, trữ lượng và cấu trúc rừng.\nd) Đúng - Rừng đầu nguồn giữ nước, điều tiết dòng chảy mùa kiệt; tăng dòng chảy ngọt mùa khô có thể góp phần hạn chế xâm nhập mặn ở hạ lưu."
  },
  {
    "id": "kntt_b5_sa_1",
    "type": "short_answer",
    "text": "Năm 2024, tổng diện tích tự nhiên của nước ta là 33,1 triệu ha, độ che phủ rừng đạt 46,7%. Hãy cho biết diện tích đất có rừng của nước ta năm 2024 là bao nhiêu triệu ha (làm tròn kết quả đến một chữ số thập phân).\nTrả lời: ............................................................",
    "correctAnswer": "15,5",
    "unit": "triệu ha",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Diện tích có rừng = 33,1 × 46,7/100 = 15,4577 triệu ha. Làm tròn một chữ số thập phân: 15,5 triệu ha.",
    "tips": "Đáp số: 15,5 triệu ha"
  },
  {
    "id": "kntt_b5_sa_2",
    "type": "short_answer",
    "text": "Cho bảng số liệu:\nDiện tích rừng và diện tích tự nhiên của vùng Đồng bằng sông Hồng và Đồng bằng sông Cửu Long năm 2024\n(Nguồn: Cục Thống kê, 2024)\nCăn cứ vào bảng số liệu trên, hãy cho biết tỉ lệ che phủ rừng của Đồng bằng sông Hồng cao hơn Đồng bằng sông Cửu Long bao nhiêu điểm phần trăm (làm tròn kết quả đến một chữ số thập phân).\nTrả lời: ............................................................",
    "context": "| Vùng | Tổng diện tích rừng (nghìn ha) | Tổng diện tích tự nhiên (km²) |\n| --- | --- | --- |\n| Đồng bằng sông Hồng | 436,9 | 21 278,7 |\n| Đồng bằng sông Cửu Long | 242,2 | 40 921,8 |",
    "correctAnswer": "14,6",
    "unit": "điểm phần trăm",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Đổi diện tích tự nhiên: 21 278,7 km² = 2 127,87 nghìn ha; 40 921,8 km² = 4 092,18 nghìn ha. Độ che phủ ĐBSH = 436,9/2 127,87 ×100 ≈ 20,5%. Độ che phủ ĐBSCL = 242,2/4 092,18 ×100 ≈ 5,9%. Chênh lệch = 20,5 - 5,9 ≈ 14,6 điểm phần trăm.",
    "tips": "Đáp số: 14,6 điểm phần trăm"
  },
  {
    "id": "kntt_b5_sa_3",
    "type": "short_answer",
    "text": "Năm 2023, diện tích rừng tự nhiên của Đồng bằng sông Cửu Long là 79,2 nghìn ha; rừng trồng là 165,4 nghìn ha. Cho biết năm 2023, rừng trồng chiếm bao nhiêu % tổng diện tích rừng của vùng (làm tròn kết quả đến một chữ số thập phân).\nTrả lời: ............................................................",
    "correctAnswer": "67,6",
    "unit": "%",
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Tổng diện tích rừng = 79,2 + 165,4 = 244,6 nghìn ha. Tỉ trọng rừng trồng = 165,4/244,6 ×100 = 67,6206% ≈ 67,6%.",
    "tips": "Đáp số: 67,6%"
  },
  {
    "id": "kntt_tt_mc_1",
    "type": "multiple_choice",
    "text": "Lũ quét xảy ra ở nước ta chủ yếu do",
    "options": [
      "mất lớp phủ thực vật, bề mặt đất dễ bị bóc mòn, địa hình bị chia cắt.",
      "bề mặt đất dễ bị bóc mòn, mất lớp phủ thực vật và mưa lớn kéo dài.",
      "địa hình bị chia cắt, mất lớp phủ thực vật, mưa có cường độ rất lớn.",
      "địa hình chia cắt mạnh, mất lớp phủ thực vật, mưa lớn thời gian dài."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Lũ quét hình thành nhanh ở lưu vực dốc, chia cắt, mất lớp phủ và gặp mưa cường độ rất lớn.",
    "tips": "Đáp án C: địa hình bị chia cắt, mất lớp phủ thực vật, mưa có cường độ rất lớn."
  },
  {
    "id": "kntt_tt_mc_2",
    "type": "multiple_choice",
    "text": "Giải pháp chủ yếu để phòng chống hạn hán lâu dài ở nước ta là",
    "options": [
      "phát triển sản xuất thủy điện, làm ruộng bậc thang, bảo tồn rừng đầu nguồn.",
      "xây dựng các công trình thủy lợi, trồng rừng, bảo vệ rừng, canh tác hợp lí.",
      "đào hố vẩy cá, trồng cây theo băng, áp dụng hệ thống tưới nước nhỏ giọt.",
      "ngăn thủy triều xâm nhập sâu, chuyển đổi cơ cấu cây trồng, tiết kiệm nước."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Giải pháp lâu dài phải tăng khả năng trữ - điều tiết nước bằng thủy lợi, bảo vệ/trồng rừng và tổ chức canh tác hợp lí.",
    "tips": "Đáp án B: xây dựng các công trình thủy lợi, trồng rừng, bảo vệ rừng, canh tác hợp lí."
  },
  {
    "id": "kntt_tt_mc_3",
    "type": "multiple_choice",
    "text": "Mưa bão ở nước ta chậm dần từ Bắc vào Nam chủ yếu do tác động của",
    "options": [
      "sự dịch chuyển dải hội tụ nhiệt đới từ Bắc vào Nam.",
      "hoạt động gió mùa Đông Bắc lên tầm vùng áp thấp.",
      "hoạt động gió mùa Tây Nam mạnh về các tháng sau.",
      "gió tây nam từ Bắc Ấn Độ Dương đến muộn hơn."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Nhận biết",
    "explanation": "Dải hội tụ nhiệt đới dịch chuyển dần từ Bắc xuống Nam làm thời gian mưa bão cũng chậm dần theo hướng này.",
    "tips": "Đáp án A: sự dịch chuyển dải hội tụ nhiệt đới từ Bắc vào Nam."
  },
  {
    "id": "kntt_tt_mc_4",
    "type": "multiple_choice",
    "text": "Giải pháp chủ yếu nào sau đây để hạn chế tình trạng sạt lở đất vào mùa mưa ở các khu vực đồi núi của nước ta?",
    "options": [
      "Bảo vệ đa dạng hệ sinh thái rừng.",
      "Tăng độ che phủ cho bề mặt đất.",
      "Cảnh báo sớm cường độ mưa.",
      "Quy hoạch khu dân cư hợp lí."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Tăng độ che phủ giúp giảm dòng chảy mặt, tăng liên kết đất và hạn chế sạt lở; đây là giải pháp phòng ngừa nền tảng.",
    "tips": "Đáp án B: Tăng độ che phủ cho bề mặt đất."
  },
  {
    "id": "kntt_tt_mc_5",
    "type": "multiple_choice",
    "text": "Giải pháp nào sau đây là chủ yếu để hạn chế thiệt hại do lũ lụt gây ra ở nước ta?",
    "options": [
      "Đẩy mạnh công tác bảo vệ rừng đặc dụng.",
      "Nâng cao năng lực ứng phó của địa phương.",
      "Bảo vệ và sử dụng tiết kiệm nguồn nước.",
      "Điều chỉnh cơ cấu cây công nghiệp lâu năm."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Giảm thiệt hại lũ lụt cần nâng cao dự báo, cảnh báo, sơ tán và năng lực ứng phó tại địa phương.",
    "tips": "Đáp án B: Nâng cao năng lực ứng phó của địa phương."
  },
  {
    "id": "kntt_tt_mc_6",
    "type": "multiple_choice",
    "text": "Giải pháp chủ yếu nào sau đây để hạn chế tình trạng xâm nhập mặn vào mùa khô ở các khu vực ven biển của nước ta?",
    "options": [
      "Phát triển giống cây chịu mặn.",
      "Phát triển mạng lưới thủy lợi.",
      "Sử dụng tiết kiệm nguồn nước.",
      "Thay đổi cơ cấu mùa vụ sản xuất."
    ],
    "correctAnswerIndex": 1,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Thông hiểu",
    "explanation": "Mạng lưới thủy lợi, cống kiểm soát mặn và trữ nước ngọt là giải pháp chủ yếu hạn chế xâm nhập mặn mùa khô.",
    "tips": "Đáp án B: Phát triển mạng lưới thủy lợi."
  },
  {
    "id": "kntt_tt_mc_7",
    "type": "multiple_choice",
    "text": "Mực nước sông dâng cao trong một thời gian nhất định rồi rút xuống là hiện tượng",
    "options": [
      "lũ.",
      "lũ quét.",
      "ngập lụt.",
      "bão."
    ],
    "correctAnswerIndex": 0,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Lũ là hiện tượng mực nước sông dâng cao trong một thời gian rồi rút xuống.",
    "tips": "Đáp án A: lũ."
  },
  {
    "id": "kntt_tt_mc_8",
    "type": "multiple_choice",
    "text": "Thiên tai không xảy ra ở miền núi nước ta là",
    "options": [
      "sạt lở đất.",
      "hạn hán.",
      "xâm nhập mặn.",
      "áp thấp nhiệt đới."
    ],
    "correctAnswerIndex": 2,
    "topic": "Địa lí tự nhiên",
    "lesson": "Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
    "cognitiveLevel": "Vận dụng",
    "explanation": "Xâm nhập mặn xảy ra chủ yếu ở vùng cửa sông, ven biển; không phải thiên tai xảy ra ở miền núi.",
    "tips": "Đáp án C: xâm nhập mặn."
  }
];
