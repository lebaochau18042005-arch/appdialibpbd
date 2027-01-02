/**
 * knttCurriculum.ts
 * Chương trình môn Địa lí 3 Khối (Lớp 10, Lớp 11, Lớp 12) – Bộ sách "Kết nối tri thức với cuộc sống"
 * Nhà xuất bản Giáo dục Việt Nam (NXBGDVN) – Chuẩn Chương trình GDPT 2018 & TT 17/2025/TT-BGDĐT
 */

import { Question } from '../types';

export type GradeLevel = 10 | 11 | 12;

export interface KnttPart {
  id: string;
  grade: GradeLevel;
  title: string;
  description: string;
  lessons: string[];
}

export const GRADE_META: Record<GradeLevel, { label: string; shortLabel: string; badge: string; description: string }> = {
  12: {
    label: 'Địa lí 12 (Trọng tâm 2026)',
    shortLabel: 'Khối 12',
    badge: '34 tỉnh/thành mới 2025',
    description: 'Địa lí Việt Nam theo NQ 202/2025/QH15 & TT 17/2025/TT-BGDĐT',
  },
  11: {
    label: 'Địa lí 11 (Ôn thi 2026)',
    shortLabel: 'Khối 11',
    badge: 'KT-XH Thế giới & Khu vực',
    description: 'Toàn cầu hóa, EU, Đông Nam Á, Hoa Kỳ, Nga, Nhật Bản, Trung Quốc...',
  },
  10: {
    label: 'Địa lí 10 (Nền tảng 2026)',
    shortLabel: 'Khối 10',
    badge: 'Tự nhiên & KT-XH đại cương',
    description: 'Bản đồ, Trái Đất, Khí quyển, Thủy quyển, Quy luật địa lí & Kinh tế thế giới',
  },
};

export const KNTT_PARTS: KnttPart[] = [
  // ===================== ĐỊA LÍ 12 =====================
  {
    id: 'part_1',
    grade: 12,
    title: 'Phần 1: Địa lí tự nhiên',
    description: 'Vị trí địa lí, phạm vi lãnh thổ, thiên nhiên nhiệt đới ẩm gió mùa, sự phân hóa tự nhiên và bảo vệ môi trường',
    lessons: [
      'Bài 1: Vị trí địa lí và phạm vi lãnh thổ',
      'Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa',
      'Bài 3: Sự phân hoá đa dạng của thiên nhiên',
      'Bài 4: Thực hành: Viết báo cáo về sự phân hóa tự nhiên Việt Nam',
      'Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường',
      'Bài 6: Thực hành: Tuyên truyền sử dụng hợp lí tài nguyên thiên nhiên hoặc bảo vệ môi trường ở địa phương',
    ]
  },
  {
    id: 'part_2',
    grade: 12,
    title: 'Phần 2: Địa lí dân cư',
    description: 'Quy mô, cơ cấu dân số, lao động và việc làm, quá trình đô thị hóa',
    lessons: [
      'Bài 7: Dân số Việt Nam',
      'Bài 8: Lao động và việc làm',
      'Bài 9: Đô thị hoá',
      'Bài 10: Thực hành: Viết báo cáo về một chủ đề dân cư ở Việt Nam',
    ]
  },
  {
    id: 'part_3',
    grade: 12,
    title: 'Phần 3: Địa lí các ngành kinh tế',
    description: 'Chuyển dịch cơ cấu kinh tế, nông nghiệp, lâm nghiệp, thủy sản, công nghiệp và các ngành dịch vụ',
    lessons: [
      'Bài 11: Chuyển dịch cơ cấu kinh tế',
      'Bài 12: Vấn đề phát triển ngành nông nghiệp',
      'Bài 13: Vấn đề phát triển ngành lâm nghiệp và thuỷ sản',
      'Bài 14: Tổ chức lãnh thổ nông nghiệp',
      'Bài 15: Thực hành: Tìm hiểu vai trò, tình hình phát triển và chuyển dịch cơ cấu ngành nông nghiệp, lâm nghiệp và thuỷ sản',
      'Bài 16: Chuyển dịch cơ cấu ngành công nghiệp',
      'Bài 17: Một số ngành công nghiệp',
      'Bài 18: Một số hình thức tổ chức lãnh thổ công nghiệp',
      'Bài 19: Thực hành: Vẽ biểu đồ, nhận xét và giải thích tình hình phát triển ngành công nghiệp',
      'Bài 20: Vai trò, các nhân tố ảnh hưởng đến sự phát triển và phân bố các ngành dịch vụ',
      'Bài 21: Giao thông vận tải và bưu chính viễn thông',
      'Bài 22: Thương mại và du lịch',
      'Bài 23: Thực hành: Tìm hiểu sự phát triển một số ngành dịch vụ',
    ]
  },
  {
    id: 'part_4',
    grade: 12,
    title: 'Phần 4: Địa lí các vùng kinh tế - xã hội',
    description: 'Khai thác thế mạnh và phát triển kinh tế - xã hội 6 vùng kinh tế mới, kinh tế biển, đảo và an ninh quốc phòng',
    lessons: [
      'Bài 24: Khai thác thế mạnh ở Trung du và miền núi Bắc Bộ',
      'Bài 25: Phát triển kinh tế - xã hội ở Đồng bằng sông Hồng',
      'Bài 26: Thực hành: Tìm hiểu vấn đề phát triển kinh tế biển ở Đồng bằng sông Hồng',
      'Bài 27: Phát triển kinh tế - xã hội ở Bắc Trung Bộ',
      'Bài 28: Phát triển kinh tế - xã hội ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)',
      'Bài 29: Thực hành: Phân tích ý nghĩa của phát triển kinh tế - xã hội đối với quốc phòng, an ninh ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)',
      'Bài 30: Phát triển kinh tế - xã hội ở Đông Nam Bộ',
      'Bài 31: Sử dụng hợp lí tự nhiên để phát triển kinh tế ở Đồng bằng sông Cửu Long',
      'Bài 32: Thực hành: Viết báo cáo về biến đổi khí hậu ở Đồng bằng sông Cửu Long',
      'Bài 33: Phát triển kinh tế và đảm bảo quốc phòng an ninh ở Biển Đông và các đảo, quần đảo',
      'Bài 34: Thực hành: Viết báo cáo tuyên truyền về bảo vệ chủ quyền biển, đảo của Việt Nam',
    ]
  },
  {
    id: 'part_5',
    grade: 12,
    title: 'Phần 5: Địa lí địa phương & Bổ trợ ôn thi',
    description: 'Địa lí địa phương và chuyên đề khu vực Đông Nam Á (Lớp 11 KNTT)',
    lessons: [
      'Bài 35: Thực hành: Tìm hiểu địa lí địa phương',
      'Khu vực Đông Nam Á (Địa lí 11 - Kết nối tri thức)',
    ]
  },

  // ===================== ĐỊA LÍ 11 (Theo Phụ lục 1 KHDH 2026–2027) =====================
  {
    id: 'g11_part_1',
    grade: 11,
    title: 'Lớp 11 – Phần 1: Một số vấn đề về kinh tế - xã hội thế giới',
    description: 'Nhóm nước phát triển & đang phát triển, toàn cầu hóa, khu vực hóa, tổ chức quốc tế và an ninh toàn cầu',
    lessons: [
      'Địa 11 - Bài 1: Sự khác biệt về trình độ phát triển kinh tế - xã hội của các nhóm nước',
      'Địa 11 - Bài 2: Toàn cầu hóa và khu vực hóa kinh tế',
      'Địa 11 - Bài 3: Thực hành: Tìm hiểu cơ hội, thách thức của toàn cầu hóa và khu vực hóa kinh tế',
      'Địa 11 - Bài 4: Một số tổ chức quốc tế và khu vực, an ninh toàn cầu',
      'Địa 11 - Bài 5: Thực hành: Viết báo cáo về nền kinh tế tri thức',
    ]
  },
  {
    id: 'g11_part_2',
    grade: 11,
    title: 'Lớp 11 – Phần 2: Địa lí khu vực và quốc gia',
    description: 'Mỹ La tinh, Liên minh châu Âu (EU), Đông Nam Á (ASEAN), Tây Nam Á, Hoa Kỳ, Nga, Nhật Bản, Trung Quốc, Ô-xtrây-li-a, Nam Phi',
    lessons: [
      'Địa 11 - Bài 6: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Mỹ La tinh',
      'Địa 11 - Bài 7: Kinh tế khu vực Mỹ La tinh',
      'Địa 11 - Bài 8: Thực hành: Viết báo cáo về tình hình phát triển kinh tế - xã hội ở Cộng hoà Liên bang Bra-xin',
      'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn',
      'Địa 11 - Bài 10: Thực hành: Viết báo cáo về sự phát triển công nghiệp của Cộng hoà Liên bang Đức',
      'Địa 11 - Bài 11: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Đông Nam Á',
      'Địa 11 - Bài 12: Kinh tế khu vực Đông Nam Á',
      'Địa 11 - Bài 13: Hiệp hội các quốc gia Đông Nam Á (ASEAN)',
      'Địa 11 - Bài 14: Thực hành: Tìm hiểu hoạt động kinh tế đối ngoại của khu vực Đông Nam Á',
      'Địa 11 - Bài 15: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội khu vực Tây Nam Á',
      'Địa 11 - Bài 16: Kinh tế khu vực Tây Nam Á',
      'Địa 11 - Bài 17: Thực hành: Viết báo cáo về vấn đề dầu khí của khu vực Tây Nam Á',
      'Địa 11 - Bài 18: Vị trí địa lí, điều kiện tự nhiên và dân cư Hoa Kỳ',
      'Địa 11 - Bài 19: Kinh tế Hoa Kỳ',
      'Địa 11 - Bài 20: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Liên bang Nga',
      'Địa 11 - Bài 21: Kinh tế Liên bang Nga',
      'Địa 11 - Bài 22: Thực hành: Tìm hiểu về công nghiệp khai thác dầu khí của Liên bang Nga',
      'Địa 11 - Bài 23: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Nhật Bản',
      'Địa 11 - Bài 24: Kinh tế Nhật Bản',
      'Địa 11 - Bài 25: Thực hành: Viết báo cáo về hoạt động kinh tế đối ngoại của Nhật Bản',
      'Địa 11 - Bài 26: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Trung Quốc',
      'Địa 11 - Bài 27: Kinh tế Trung Quốc',
      'Địa 11 - Bài 28: Thực hành: Viết báo cáo về sự thay đổi của kinh tế vùng duyên hải Trung Quốc',
      'Địa 11 - Bài 29: Thực hành: Tìm hiểu về kinh tế của Ô-xtrây-li-a',
      'Địa 11 - Bài 30: Vị trí địa lí, điều kiện tự nhiên, dân cư và xã hội Cộng hòa Nam Phi',
      'Địa 11 - Bài 31: Kinh tế Cộng hòa Nam Phi',
    ]
  },

  // ===================== ĐỊA LÍ 10 (Theo Phụ lục 1 KHDH 2026–2027) =====================
  {
    id: 'g10_part_1',
    grade: 10,
    title: 'Lớp 10 – Phần 1: Sử dụng bản đồ',
    description: 'Môn Địa lí với định hướng nghề nghiệp, phương pháp biểu hiện đối tượng trên bản đồ và ứng dụng GPS',
    lessons: [
      'Địa 10 - Bài 1: Môn Địa lí với định hướng nghề nghiệp',
      'Địa 10 - Bài 2: Một số phương pháp biểu hiện các đối tượng địa lí trên bản đồ',
      'Địa 10 - Bài 3: Sử dụng bản đồ trong học tập và đời sống, một số ứng dụng của GPS và bản đồ trong đời sống',
    ]
  },
  {
    id: 'g10_part_2',
    grade: 10,
    title: 'Lớp 10 – Phần 2: Địa lí tự nhiên đại cương',
    description: 'Trái Đất, thạch quyển, khí quyển, thủy quyển, sinh quyển và các quy luật của vỏ địa lí',
    lessons: [
      'Địa 10 - Bài 4: Sự hình thành Trái Đất, vỏ Trái Đất và vật liệu cấu tạo vỏ Trái Đất',
      'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất',
      'Địa 10 - Bài 6: Thạch quyển, thuyết kiến tạo mảng',
      'Địa 10 - Bài 7: Nội lực và ngoại lực',
      'Địa 10 - Bài 8: Thực hành: Sự phân bố các vành đai động đất, núi lửa',
      'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
      'Địa 10 - Bài 10: Thực hành: Đọc bản đồ các đới và các kiểu khí hậu trên Trái Đất, phân tích biểu đồ một số kiểu khí hậu',
      'Địa 10 - Bài 11: Thủy quyển, nước trên lục địa',
      'Địa 10 - Bài 12: Nước biển và đại dương',
      'Địa 10 - Bài 13: Thực hành: Phân tích chế độ nước của sông Hồng',
      'Địa 10 - Bài 14: Đất trên Trái Đất',
      'Địa 10 - Bài 15: Sinh quyển',
      'Địa 10 - Bài 16: Thực hành: Tìm hiểu sự phân bố đất và sinh vật trên Trái Đất',
      'Địa 10 - Bài 17: Vỏ địa lí, quy luật thống nhất và hoàn chỉnh của vỏ địa lí',
      'Địa 10 - Bài 18: Quy luật địa đới và quy luật phi địa đới',
    ]
  },
  {
    id: 'g10_part_3',
    grade: 10,
    title: 'Lớp 10 – Phần 3: Địa lí kinh tế - xã hội & Phát triển bền vững',
    description: 'Dân cư, nguồn lực, cơ cấu kinh tế (GDP/GNI), nông - lâm - thủy sản, công nghiệp, dịch vụ và tăng trưởng xanh',
    lessons: [
      'Địa 10 - Bài 19: Quy mô dân số, gia tăng dân số và cơ cấu dân số',
      'Địa 10 - Bài 20: Phân bố dân cư và đô thị hóa',
      'Địa 10 - Bài 21: Các nguồn lực phát triển kinh tế',
      'Địa 10 - Bài 22: Cơ cấu kinh tế, tổng sản phẩm trong nước và tổng thu nhập quốc gia',
      'Địa 10 - Bài 23: Vai trò, đặc điểm, các nhân tố ảnh hưởng tới phát triển và phân bố nông nghiệp, lâm nghiệp, thuỷ sản',
      'Địa 10 - Bài 24: Địa lí ngành nông nghiệp',
      'Địa 10 - Bài 25: Địa lí ngành lâm nghiệp và thuỷ sản',
      'Địa 10 - Bài 26: Tổ chức lãnh thổ nông nghiệp, một số vấn đề phát triển nông nghiệp hiện đại trên thế giới và định hướng phát triển nông nghiệp trong tương lai',
      'Địa 10 - Bài 27: Thực hành: Vẽ và nhận xét biểu đồ về sản lượng lương thực của thế giới',
      'Địa 10 - Bài 28: Vai trò, đặc điểm, cơ cấu ngành công nghiệp, các nhân tố ảnh hưởng tới sự phát triển và phân bố công nghiệp',
      'Địa 10 - Bài 29: Địa lí một số ngành công nghiệp',
      'Địa 10 - Bài 30: Tổ chức lãnh thổ công nghiệp',
      'Địa 10 - Bài 31: Tác động của công nghiệp đối với môi trường, phát triển năng lượng tái tạo, định hướng phát triển công nghiệp trong tương lai',
      'Địa 10 - Bài 32: Thực hành: Viết báo cáo tìm hiểu một vấn đề về công nghiệp',
      'Địa 10 - Bài 33: Cơ cấu, vai trò, đặc điểm, các nhân tố ảnh hưởng đến sự phát triển và phân bố dịch vụ',
      'Địa 10 - Bài 34: Địa lí ngành giao thông vận tải',
      'Địa 10 - Bài 35: Địa lí ngành bưu chính viễn thông',
      'Địa 10 - Bài 36: Địa lí ngành du lịch',
      'Địa 10 - Bài 37: Địa lí ngành thương mại và ngành tài chính ngân hàng',
      'Địa 10 - Bài 38: Thực hành: Viết báo cáo tìm hiểu về một ngành dịch vụ',
      'Địa 10 - Bài 39: Môi trường và tài nguyên thiên nhiên',
      'Địa 10 - Bài 40: Phát triển bền vững và tăng trưởng xanh',
    ]
  },
];

// Các phần riêng cho từng khối
export const KNTT_GRADE12_PARTS: KnttPart[] = KNTT_PARTS.filter(p => p.grade === 12);
export const KNTT_GRADE11_PARTS: KnttPart[] = KNTT_PARTS.filter(p => p.grade === 11);
export const KNTT_GRADE10_PARTS: KnttPart[] = KNTT_PARTS.filter(p => p.grade === 10);

export function getPartsByGrade(grade: GradeLevel | 'all'): KnttPart[] {
  if (grade === 'all') return KNTT_PARTS;
  return KNTT_PARTS.filter(p => p.grade === grade);
}

// Toàn bộ bài học chuẩn SGK Địa lí 3 khối (Lớp 12: 36 mục, Lớp 11: 31 bài, Lớp 10: 40 bài = 107 mục)
export const KNTT_LESSONS: string[] = KNTT_PARTS.flatMap(p => p.lessons);
const KNTT_LESSON_SET = new Set(KNTT_LESSONS);

// Chủ đề chuẩn 3 khối KNTT
export const KNTT_TOPICS: string[] = [
  'Địa lí tự nhiên',
  'Địa lí dân cư',
  'Địa lí các ngành kinh tế',
  'Địa lí các vùng kinh tế - xã hội',
  'Khu vực Đông Nam Á (Lớp 11)',
  'Địa lí 11: Kinh tế - xã hội thế giới',
  'Địa lí 11: Địa lí khu vực và quốc gia',
  'Địa lí 10: Bản đồ & Tự nhiên',
  'Địa lí 10: Kinh tế - xã hội & Bền vững',
];

/**
 * Xác định Khối lớp (10 | 11 | 12) từ tên bài học hoặc chủ đề
 */
export function getLessonGrade(lesson?: string, topic?: string): GradeLevel {
  const l = (lesson || '').trim();
  const t = (topic || '').trim();
  if (/^Địa\s*10\s*-/i.test(l) || /^Địa lí 10:/i.test(t)) return 10;
  if (/^Địa\s*11\s*-/i.test(l) || /^Địa lí 11:/i.test(t) || l.includes('Địa lí 11') || t.includes('Lớp 11')) return 11;
  return 12;
}

/**
 * Suy ra Chủ đề chuẩn (KNTT_TOPICS) từ một tên bài học chuẩn trong KNTT_LESSONS
 */
export function getTopicForKnttLesson(lesson: string): string {
  const l = (lesson || '').trim();
  if (l === 'Khu vực Đông Nam Á (Địa lí 11 - Kết nối tri thức)') {
    return 'Khu vực Đông Nam Á (Lớp 11)';
  }

  // Địa lí 10
  const g10 = l.match(/^Địa\s*10\s*-\s*Bài\s*(\d+)/i);
  if (g10) {
    const num = parseInt(g10[1], 10);
    return num <= 18 ? 'Địa lí 10: Bản đồ & Tự nhiên' : 'Địa lí 10: Kinh tế - xã hội & Bền vững';
  }

  // Địa lí 11
  const g11 = l.match(/^Địa\s*11\s*-\s*Bài\s*(\d+)/i);
  if (g11) {
    const num = parseInt(g11[1], 10);
    if (num <= 5) return 'Địa lí 11: Kinh tế - xã hội thế giới';
    return 'Địa lí 11: Địa lí khu vực và quốc gia';
  }

  // Địa lí 12
  const g12 = l.match(/^Bài\s*(\d+)/i);
  if (g12) {
    const num = parseInt(g12[1], 10);
    if (num >= 1 && num <= 6) return 'Địa lí tự nhiên';
    if (num >= 7 && num <= 10) return 'Địa lí dân cư';
    if (num >= 11 && num <= 23) return 'Địa lí các ngành kinh tế';
    return 'Địa lí các vùng kinh tế - xã hội';
  }

  if (l.toLowerCase().includes('đông nam á')) return 'Khu vực Đông Nam Á (Lớp 11)';
  return 'Địa lí tự nhiên';
}

/**
 * So khớp tên bài học nghiêm ngặt theo cả Khối lớp (10/11/12) và số bài
 * Tránh nhầm "Bài 1" (Lớp 12) với "Địa 10 - Bài 1" hay "Địa 11 - Bài 1"
 */
export function matchesLessonStrict(qLesson: string | undefined, target: string | null | undefined): boolean {
  if (!qLesson || !target) return false;
  const a = qLesson.trim().toLowerCase();
  const b = target.trim().toLowerCase();
  if (!a || !b) return false;
  if (a === b) return true;

  const gradeA = getLessonGrade(qLesson);
  const gradeB = getLessonGrade(target);
  if (gradeA !== gradeB) return false;

  const numA = a.match(/(?:địa\s*(?:10|11|12)\s*-\s*)?bài\s+(\d+)\s*[:.-]/i);
  const numB = b.match(/(?:địa\s*(?:10|11|12)\s*-\s*)?bài\s+(\d+)\s*[:.-]/i);
  if (numA && numB) return numA[1] === numB[1];
  return false;
}

/**
 * Chuẩn hóa câu hỏi sang bài học và chủ đề chuẩn SGK Kết nối tri thức với cuộc sống (3 Khối)
 */
export function remapQuestionToKNTT(q: Question): { lesson: string; topic: string } {
  const qText = (q.text || '').toLowerCase();
  const qContext = (q.context || '').toLowerCase();
  const oldLesson = (q.lesson || '').trim();
  const oldTopic = (q.topic || '').trim();

  // 0. Nếu câu hỏi ĐÃ có tên bài học chuẩn nằm trong KNTT_LESSONS (cả 3 khối 10, 11, 12)
  //    → GIỮ NGUYÊN bài gốc để không bị nhảy nhầm sang bài khác (vd: Bài 1 bị nhảy sang Bài 33)!
  if (KNTT_LESSON_SET.has(oldLesson)) {
    return {
      lesson: oldLesson,
      topic: getTopicForKnttLesson(oldLesson),
    };
  }

  // 0b. Nhận diện nhanh câu hỏi Khối 10 / Khối 11 từ từ khóa đặc trưng
  if (oldTopic.startsWith('Địa lí 10:') || oldLesson.startsWith('Địa 10')) {
    if (qText.includes('thạch quyển') || qText.includes('kiến tạo mảng') || qText.includes('nội lực') || qText.includes('ngoại lực')) {
      return { topic: 'Địa lí 10: Bản đồ & Tự nhiên', lesson: 'Địa 10 - Bài 6: Thạch quyển, thuyết kiến tạo mảng' };
    }
    if (qText.includes('khí quyển') || qText.includes('frông') || qText.includes('áp cao') || qText.includes('áp thấp')) {
      return { topic: 'Địa lí 10: Bản đồ & Tự nhiên', lesson: 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu' };
    }
    if (qText.includes('thủy quyển') || qText.includes('thủy triều') || qText.includes('dòng biển') || qText.includes('sóng biển')) {
      return { topic: 'Địa lí 10: Bản đồ & Tự nhiên', lesson: 'Địa 10 - Bài 12: Nước biển và đại dương' };
    }
    if (qText.includes('quy luật địa đới') || qText.includes('phi địa đới') || qText.includes('đai cao')) {
      return { topic: 'Địa lí 10: Bản đồ & Tự nhiên', lesson: 'Địa 10 - Bài 18: Quy luật địa đới và quy luật phi địa đới' };
    }
    if (qText.includes('gdp') || qText.includes('gni') || qText.includes('cơ cấu kinh tế')) {
      return { topic: 'Địa lí 10: Kinh tế - xã hội & Bền vững', lesson: 'Địa 10 - Bài 22: Cơ cấu kinh tế, tổng sản phẩm trong nước và tổng thu nhập quốc gia' };
    }
    return { topic: 'Địa lí 10: Bản đồ & Tự nhiên', lesson: 'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất' };
  }

  if (oldTopic.startsWith('Địa lí 11:') || oldLesson.startsWith('Địa 11')) {
    if (qText.includes('toàn cầu hóa') || qText.includes('khu vực hóa')) {
      return { topic: 'Địa lí 11: Kinh tế - xã hội thế giới', lesson: 'Địa 11 - Bài 2: Toàn cầu hóa và khu vực hóa kinh tế' };
    }
    if (qText.includes('liên minh châu âu') || qText.includes(' eu')) {
      return { topic: 'Địa lí 11: Địa lí khu vực và quốc gia', lesson: 'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn' };
    }
    if (qText.includes('hoa kỳ') || qText.includes('hoa kì')) {
      return { topic: 'Địa lí 11: Địa lí khu vực và quốc gia', lesson: 'Địa 11 - Bài 19: Kinh tế Hoa Kỳ' };
    }
    if (qText.includes('nhật bản')) {
      return { topic: 'Địa lí 11: Địa lí khu vực và quốc gia', lesson: 'Địa 11 - Bài 24: Kinh tế Nhật Bản' };
    }
    if (qText.includes('trung quốc')) {
      return { topic: 'Địa lí 11: Địa lí khu vực và quốc gia', lesson: 'Địa 11 - Bài 27: Kinh tế Trung Quốc' };
    }
    if (qText.includes('liên bang nga') || qText.includes('nước nga')) {
      return { topic: 'Địa lí 11: Địa lí khu vực và quốc gia', lesson: 'Địa 11 - Bài 21: Kinh tế Liên bang Nga' };
    }
    return { topic: 'Địa lí 11: Kinh tế - xã hội thế giới', lesson: 'Địa 11 - Bài 1: Sự khác biệt về trình độ phát triển kinh tế - xã hội của các nhóm nước' };
  }

  // 1. Đông Nam Á (Lớp 11)
  if (
    oldTopic.includes('Đông Nam Á') ||
    oldLesson.includes('Đông Nam Á') ||
    qText.includes('đông nam á') ||
    qText.includes('asean') ||
    qContext.includes('đông nam á')
  ) {
    // Nếu câu hỏi về vị trí địa lí hoặc lãnh thổ nước ta thì thuộc Bài 1 (Lớp 12)
    if (
      oldLesson.includes('Vị trí địa lí') ||
      oldLesson.includes('lãnh thổ') ||
      qText.includes('vị trí địa lí nước ta') ||
      qText.includes('lãnh thổ nước ta') ||
      qText.includes('vùng biển của nước ta') ||
      qText.includes('phạm vi lãnh thổ')
    ) {
      return {
        topic: 'Địa lí tự nhiên',
        lesson: 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ'
      };
    }

    return {
      topic: 'Khu vực Đông Nam Á (Lớp 11)',
      lesson: 'Khu vực Đông Nam Á (Địa lí 11 - Kết nối tri thức)'
    };
  }

  // 2. Vùng kinh tế - xã hội (Lớp 12)
  if (
    oldLesson.includes('Đồng bằng sông Cửu Long') ||
    qText.includes('đồng bằng sông cửu long') ||
    qText.includes('đbscl') ||
    qContext.includes('đồng bằng sông cửu long')
  ) {
    return {
      topic: 'Địa lí các vùng kinh tế - xã hội',
      lesson: 'Bài 31: Sử dụng hợp lí tự nhiên để phát triển kinh tế ở Đồng bằng sông Cửu Long'
    };
  }

  if (oldLesson.includes('Đông Nam Bộ') || qText.includes('đông nam bộ') || qContext.includes('đông nam bộ')) {
    return {
      topic: 'Địa lí các vùng kinh tế - xã hội',
      lesson: 'Bài 30: Phát triển kinh tế - xã hội ở Đông Nam Bộ'
    };
  }

  if (
    oldLesson.includes('Tây Nguyên') ||
    oldLesson.includes('Nam Trung Bộ') ||
    qText.includes('tây nguyên') ||
    qText.includes('duyên hải nam trung bộ') ||
    qText.includes('nam trung bộ')
  ) {
    return {
      topic: 'Địa lí các vùng kinh tế - xã hội',
      lesson: 'Bài 28: Phát triển kinh tế - xã hội ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)'
    };
  }

  if (oldLesson.includes('Bắc Trung Bộ') || qText.includes('bắc trung bộ')) {
    return {
      topic: 'Địa lí các vùng kinh tế - xã hội',
      lesson: 'Bài 27: Phát triển kinh tế - xã hội ở Bắc Trung Bộ'
    };
  }

  if (
    oldLesson.includes('Đồng bằng sông Hồng') ||
    qText.includes('đồng bằng sông hồng') ||
    qText.includes('đb sông hồng')
  ) {
    return {
      topic: 'Địa lí các vùng kinh tế - xã hội',
      lesson: 'Bài 25: Phát triển kinh tế - xã hội ở Đồng bằng sông Hồng'
    };
  }

  if (oldLesson.includes('Trung du và miền núi') || qText.includes('trung du và miền núi')) {
    return {
      topic: 'Địa lí các vùng kinh tế - xã hội',
      lesson: 'Bài 24: Khai thác thế mạnh ở Trung du và miền núi Bắc Bộ'
    };
  }

  if (
    oldLesson.includes('Biển Đông') ||
    qText.includes('biển đông') ||
    qText.includes('hoàng sa') ||
    qText.includes('trường sa') ||
    qText.includes('hải đảo') ||
    qText.includes('kinh tế biển')
  ) {
    return {
      topic: 'Địa lí các vùng kinh tế - xã hội',
      lesson: 'Bài 33: Phát triển kinh tế và đảm bảo quốc phòng an ninh ở Biển Đông và các đảo, quần đảo'
    };
  }

  // 3. Ngành dịch vụ
  if (
    oldLesson.includes('Giao thông') ||
    qText.includes('giao thông') ||
    qText.includes('đường bộ') ||
    qText.includes('đường sắt') ||
    qText.includes('đường biển') ||
    qText.includes('hàng không') ||
    qText.includes('bưu chính') ||
    qText.includes('viễn thông')
  ) {
    return {
      topic: 'Địa lí các ngành kinh tế',
      lesson: 'Bài 21: Giao thông vận tải và bưu chính viễn thông'
    };
  }

  if (
    oldLesson.includes('Thương mại') ||
    oldLesson.includes('du lịch') ||
    qText.includes('xuất khẩu') ||
    qText.includes('nhập khẩu') ||
    qText.includes('du lịch') ||
    qText.includes('nội thương') ||
    qText.includes('ngoại thương') ||
    qText.includes('cán cân xuất nhập khẩu')
  ) {
    return {
      topic: 'Địa lí các ngành kinh tế',
      lesson: 'Bài 22: Thương mại và du lịch'
    };
  }

  if (oldLesson.includes('dịch vụ') || qText.includes('ngành dịch vụ')) {
    return {
      topic: 'Địa lí các ngành kinh tế',
      lesson: 'Bài 20: Vai trò, các nhân tố ảnh hưởng đến sự phát triển và phân bố các ngành dịch vụ'
    };
  }

  // 4. Ngành công nghiệp
  if (
    oldLesson.includes('công nghiệp') ||
    oldLesson.includes('Công nghiệp') ||
    qText.includes('công nghiệp')
  ) {
    if (
      qText.includes('khu công nghiệp') ||
      qText.includes('trung tâm công nghiệp') ||
      qText.includes('tổ chức lãnh thổ')
    ) {
      return { topic: 'Địa lí các ngành kinh tế', lesson: 'Bài 18: Một số hình thức tổ chức lãnh thổ công nghiệp' };
    }
    if (
      qText.includes('cơ cấu ngành công nghiệp') ||
      qText.includes('chuyển dịch cơ cấu công nghiệp')
    ) {
      return { topic: 'Địa lí các ngành kinh tế', lesson: 'Bài 16: Chuyển dịch cơ cấu ngành công nghiệp' };
    }
    return { topic: 'Địa lí các ngành kinh tế', lesson: 'Bài 17: Một số ngành công nghiệp' };
  }

  // 5. Ngành nông - lâm - thủy sản
  if (
    oldLesson.includes('nông nghiệp') ||
    oldLesson.includes('Nông nghiệp') ||
    qText.includes('nông nghiệp') ||
    qText.includes('lúa') ||
    qText.includes('cây ăn quả') ||
    qText.includes('cây công nghiệp') ||
    qText.includes('chăn nuôi') ||
    qText.includes('thủy sản') ||
    qText.includes('lâm nghiệp') ||
    qText.includes('trồng trọt')
  ) {
    if (
      qText.includes('thủy sản') ||
      qText.includes('thuỷ sản') ||
      qText.includes('lâm nghiệp') ||
      qText.includes('nuôi trồng') ||
      qText.includes('đánh bắt') ||
      qText.includes('tôm') ||
      qText.includes('cá tra') ||
      qText.includes('trồng rừng')
    ) {
      return { topic: 'Địa lí các ngành kinh tế', lesson: 'Bài 13: Vấn đề phát triển ngành lâm nghiệp và thuỷ sản' };
    }
    if (qText.includes('trang trại') || qText.includes('vùng chuyên canh') || qText.includes('tổ chức lãnh thổ')) {
      return { topic: 'Địa lí các ngành kinh tế', lesson: 'Bài 14: Tổ chức lãnh thổ nông nghiệp' };
    }
    return { topic: 'Địa lí các ngành kinh tế', lesson: 'Bài 12: Vấn đề phát triển ngành nông nghiệp' };
  }

  // 6. Chuyển dịch cơ cấu kinh tế
  if (
    oldLesson.includes('Chuyển dịch') ||
    qText.includes('chuyển dịch cơ cấu') ||
    qText.includes('cơ cấu gdp') ||
    qText.includes('thành phần kinh tế') ||
    qText.includes('công nghiệp hóa') ||
    qText.includes('khu vực kinh tế')
  ) {
    return {
      topic: 'Địa lí các ngành kinh tế',
      lesson: 'Bài 11: Chuyển dịch cơ cấu kinh tế'
    };
  }

  // 7. Dân cư - Lao động - Đô thị hóa
  if (
    oldLesson.includes('Đô thị') ||
    qText.includes('đô thị') ||
    qText.includes('thành thị') ||
    qText.includes('tỉ lệ dân thành thị')
  ) {
    return {
      topic: 'Địa lí dân cư',
      lesson: 'Bài 9: Đô thị hoá'
    };
  }

  if (
    oldLesson.includes('Lao động') ||
    qText.includes('lao động') ||
    qText.includes('việc làm') ||
    qText.includes('thất nghiệp')
  ) {
    return {
      topic: 'Địa lí dân cư',
      lesson: 'Bài 8: Lao động và việc làm'
    };
  }

  if (
    oldTopic.includes('dân cư') ||
    oldLesson.includes('Dân số') ||
    qText.includes('dân số') ||
    qText.includes('mật độ dân số') ||
    qText.includes('tỉ suất sinh') ||
    qText.includes('gia tăng tự nhiên') ||
    qText.includes('cơ cấu dân số') ||
    qText.includes('dân tộc')
  ) {
    return {
      topic: 'Địa lí dân cư',
      lesson: 'Bài 7: Dân số Việt Nam'
    };
  }

  // 8. Tự nhiên: Bài 5 - Tài nguyên & môi trường
  if (
    oldLesson.includes('môi trường') ||
    oldLesson.includes('tài nguyên') ||
    qText.includes('tài nguyên rừng') ||
    qText.includes('đa dạng sinh học') ||
    qText.includes('bảo vệ môi trường') ||
    qText.includes('ô nhiễm') ||
    qText.includes('suy thoái đất') ||
    qText.includes('xói mòn') ||
    qText.includes('sách đỏ') ||
    qText.includes('vườn quốc gia') ||
    qText.includes('thiên tai') ||
    qText.includes('bão') ||
    qText.includes('lũ quét') ||
    qText.includes('hạn hán') ||
    qText.includes('ngập lụt')
  ) {
    return {
      topic: 'Địa lí tự nhiên',
      lesson: 'Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường'
    };
  }

  // 8b. Tự nhiên: Bài 1 - Vị trí địa lí và phạm vi lãnh thổ
  if (
    oldLesson.includes('Vị trí') ||
    oldLesson.includes('lãnh thổ') ||
    qText.includes('vị trí địa lí') ||
    qText.includes('phạm vi lãnh thổ') ||
    qText.includes('đường biên giới') ||
    qText.includes('lãnh hải') ||
    qText.includes('nội thủy') ||
    qText.includes('đặc quyền kinh tế') ||
    qText.includes('thềm lục địa') ||
    qText.includes('đường cơ sở') ||
    qText.includes('cực bắc') ||
    qText.includes('cực nam') ||
    qText.includes('cực tây') ||
    qText.includes('cực đông') ||
    qText.includes('tọa độ địa lí') ||
    qText.includes('nội chí tuyến bán cầu bắc') ||
    qText.includes('múi giờ số 7') ||
    (qText.includes('tiếp giáp') && (qText.includes('biển đông') || qText.includes('lào') || qText.includes('campuchia') || qText.includes('trung quốc')))
  ) {
    return {
      topic: 'Địa lí tự nhiên',
      lesson: 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ'
    };
  }

  // 9. Tự nhiên: Bài 2 - Thiên nhiên nhiệt đới ẩm gió mùa
  if (
    oldLesson.includes('nhiệt đới ẩm') ||
    qText.includes('nhiệt đới ẩm') ||
    qText.includes('gió mùa') ||
    qText.includes('lượng mưa') ||
    qText.includes('nhiệt độ') ||
    qText.includes('khí hậu') ||
    qText.includes('bốc hơi')
  ) {
    return {
      topic: 'Địa lí tự nhiên',
      lesson: 'Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa'
    };
  }

  // 10. Tự nhiên: Bài 3 - Sự phân hoá đa dạng của thiên nhiên
  if (
    oldLesson.includes('phân hoá') ||
    qText.includes('địa hình') ||
    qText.includes('đồi núi') ||
    qText.includes('đồng bằng') ||
    qText.includes('đất đai') ||
    qText.includes('sinh vật') ||
    qText.includes('đất feralit')
  ) {
    return {
      topic: 'Địa lí tự nhiên',
      lesson: 'Bài 3: Sự phân hoá đa dạng của thiên nhiên'
    };
  }

  // Fallback
  return {
    topic: oldTopic || 'Địa lí tự nhiên',
    lesson: 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ'
  };
}
