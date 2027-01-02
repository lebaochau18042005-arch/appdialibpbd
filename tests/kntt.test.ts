import test from 'node:test';
import assert from 'node:assert/strict';
import {
  questions,
  lessons,
  topics,
  KNTT_PARTS,
  KNTT_LESSONS,
  KNTT_GRADE10_PARTS,
  KNTT_GRADE11_PARTS,
  KNTT_GRADE12_PARTS,
  naturalGeographyQuestions,
  grade10Questions,
  grade11Questions,
} from '../src/data.ts';
import { remapQuestionToKNTT, matchesLessonStrict, getLessonGrade } from '../src/utils/knttCurriculum.ts';

test('KNTT_LESSONS contains official lessons for all 3 grades (10, 11, 12)', () => {
  assert.equal(KNTT_LESSONS.length, 107);
  // Grade 12
  assert.ok(KNTT_LESSONS.includes('Bài 1: Vị trí địa lí và phạm vi lãnh thổ'));
  assert.ok(KNTT_LESSONS.includes('Bài 28: Phát triển kinh tế - xã hội ở Duyên hải Nam Trung Bộ và Tây Nguyên (Nam Trung Bộ)'));
  assert.ok(KNTT_LESSONS.includes('Bài 35: Thực hành: Tìm hiểu địa lí địa phương'));
  assert.ok(KNTT_LESSONS.includes('Khu vực Đông Nam Á (Địa lí 11 - Kết nối tri thức)'));
  // Grade 11 (theo Phụ lục 1 KHDH 2026-2027)
  assert.ok(KNTT_LESSONS.includes('Địa 11 - Bài 2: Toàn cầu hóa và khu vực hóa kinh tế'));
  assert.ok(KNTT_LESSONS.includes('Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn'));
  assert.ok(KNTT_LESSONS.includes('Địa 11 - Bài 19: Kinh tế Hoa Kỳ'));
  assert.ok(KNTT_LESSONS.includes('Địa 11 - Bài 24: Kinh tế Nhật Bản'));
  assert.ok(KNTT_LESSONS.includes('Địa 11 - Bài 27: Kinh tế Trung Quốc'));
  assert.ok(KNTT_LESSONS.includes('Địa 11 - Bài 31: Kinh tế Cộng hòa Nam Phi'));
  // Grade 10 (theo Phụ lục 1 KHDH 2026-2027)
  assert.ok(KNTT_LESSONS.includes('Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất'));
  assert.ok(KNTT_LESSONS.includes('Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu'));
  assert.ok(KNTT_LESSONS.includes('Địa 10 - Bài 18: Quy luật địa đới và quy luật phi địa đới'));
  assert.ok(KNTT_LESSONS.includes('Địa 10 - Bài 40: Phát triển bền vững và tăng trưởng xanh'));
});

test('KNTT_PARTS correctly defines parts across Grades 12, 11, and 10', () => {
  assert.equal(KNTT_PARTS.length, 10);
  assert.equal(KNTT_GRADE12_PARTS.length, 5);
  assert.equal(KNTT_GRADE11_PARTS.length, 2);
  assert.equal(KNTT_GRADE10_PARTS.length, 3);
  assert.equal(KNTT_GRADE12_PARTS[0].title, 'Phần 1: Địa lí tự nhiên');
});

test('100% of questions across all 3 grades have unique IDs, valid lessons/topics, and preserve Bài 1', () => {
  assert.equal(questions.length, 587);
  assert.equal(naturalGeographyQuestions.length, 146);
  assert.equal(grade11Questions.length, 36);
  assert.equal(grade10Questions.length, 36);

  const ids = new Set<string>();
  for (const q of questions) {
    assert.ok(!ids.has(q.id), `Duplicate question id: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.lesson, `Question ${q.id} must have a lesson`);
    assert.ok(KNTT_LESSONS.includes(q.lesson), `Question ${q.id} has invalid lesson: ${q.lesson}`);
    assert.ok(topics.includes(q.topic), `Question ${q.id} has invalid topic: ${q.topic}`);
  }

  // Kiểm tra 3 câu Bài 1 trước đây bị nhảy sang Bài 33 nay đã ở đúng Bài 1
  for (const b1Id of ['kntt_b1_mc1', 'kntt_b1_mc14', 'kntt_b1_tf1']) {
    const q = questions.find(item => item.id === b1Id);
    assert.equal(q?.lesson, 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ');
  }

  // Kiểm tra cập nhật đơn vị hành chính mới 1/7/2025 (34 tỉnh/thành, 21 tỉnh giáp biển)
  const sa4 = questions.find(q => q.id === 'kntt_b1_sa4');
  assert.equal(sa4?.type, 'short_answer');
  if (sa4?.type === 'short_answer') {
    assert.equal(sa4.correctAnswer, '21');
  }
  const mc6 = questions.find(q => q.id === 'kntt_b1_mc6');
  assert.equal(mc6?.type, 'multiple_choice');
  if (mc6?.type === 'multiple_choice') {
    assert.ok(mc6.options[0].includes('An Giang'));
    assert.ok(!mc6.options[0].includes('Kiên Giang'));
  }

  // Kiểm tra đủ cả 3 dạng thức cho Khối 10 & Khối 11
  for (const group of [grade10Questions, grade11Questions]) {
    assert.ok(group.some(q => q.type === 'multiple_choice'));
    assert.ok(group.some(q => q.type === 'true_false'));
    assert.ok(group.some(q => q.type === 'short_answer'));
  }
});

test('matchesLessonStrict isolates Grade 10, Grade 11, and Grade 12 lessons with identical numbers', () => {
  assert.equal(
    matchesLessonStrict(
      'Bài 1: Vị trí địa lí và phạm vi lãnh thổ',
      'Địa 10 - Bài 1: Môn Địa lí với định hướng nghề nghiệp'
    ),
    false
  );
  assert.equal(
    matchesLessonStrict(
      'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
      'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn'
    ),
    false
  );
  assert.equal(
    matchesLessonStrict(
      'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn',
      'Địa 11 - Bài 9: Liên minh châu Âu – Một liên kết khu vực lớn'
    ),
    true
  );
  assert.equal(getLessonGrade('Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất'), 10);
  assert.equal(getLessonGrade('Địa 11 - Bài 19: Kinh tế Hoa Kỳ'), 11);
  assert.equal(getLessonGrade('Bài 1: Vị trí địa lí và phạm vi lãnh thổ'), 12);
});

test('remapQuestionToKNTT preserves valid KNTT lessons and accurately categorizes unmapped ones', () => {
  const preserved = remapQuestionToKNTT({
    id: 'test_preserve_b1',
    type: 'multiple_choice',
    topic: 'Địa lí tự nhiên',
    lesson: 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ',
    text: 'Hai quần đảo Hoàng Sa và Trường Sa thuộc vùng biển nước ta trên Biển Đông',
    options: ['A', 'B', 'C', 'D'],
    correctAnswerIndex: 0
  });
  assert.equal(preserved.lesson, 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ');

  const q1 = remapQuestionToKNTT({
    id: 'test_q1',
    type: 'multiple_choice',
    topic: 'Địa lí tự nhiên',
    text: 'Căn cứ vào Atlat Địa lí Việt Nam, vị trí tiếp giáp lãnh thổ nước ta ở phía tây là',
    options: ['Lào', 'Thái Lan', 'Campuchia', 'Trung Quốc'],
    correctAnswerIndex: 0
  });
  assert.equal(q1.lesson, 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ');
  assert.equal(q1.topic, 'Địa lí tự nhiên');

  const q2 = remapQuestionToKNTT({
    id: 'test_q2',
    type: 'multiple_choice',
    topic: 'Địa lí dân cư',
    text: 'Cơ cấu dân số theo độ tuổi ở nước ta hiện nay đang có xu hướng già hóa',
    options: ['A', 'B', 'C', 'D'],
    correctAnswerIndex: 0
  });
  assert.equal(q2.lesson, 'Bài 7: Dân số Việt Nam');
  assert.equal(q2.topic, 'Địa lí dân cư');

  const q3 = remapQuestionToKNTT({
    id: 'test_q3',
    type: 'multiple_choice',
    topic: 'Địa lí dân cư',
    text: 'Tình trạng thiếu việc làm ở khu vực nông thôn nước ta chủ yếu do',
    options: ['A', 'B', 'C', 'D'],
    correctAnswerIndex: 0
  });
  assert.equal(q3.lesson, 'Bài 8: Lao động và việc làm');
  assert.equal(q3.topic, 'Địa lí dân cư');

  const q4 = remapQuestionToKNTT({
    id: 'test_q4',
    type: 'multiple_choice',
    topic: 'Địa lí các vùng kinh tế - xã hội',
    text: 'Vùng kinh tế trọng điểm phía Nam gắn với sự phát triển của vùng Đông Nam Bộ',
    options: ['A', 'B', 'C', 'D'],
    correctAnswerIndex: 0
  });
  assert.equal(q4.lesson, 'Bài 30: Phát triển kinh tế - xã hội ở Đông Nam Bộ');
  assert.equal(q4.topic, 'Địa lí các vùng kinh tế - xã hội');
});
