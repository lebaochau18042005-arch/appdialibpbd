import test from 'node:test';
import assert from 'node:assert/strict';
import mammoth from 'mammoth';
import {
  parseQuestionBankFromHtml,
  parseQuestionBankFromText,
  splitShortAnswerValueAndUnit,
  getTopicForLesson,
  analyzeBankAnswerHealth,
  applyAnswerKeyToQuestions,
  matchLessonHeading,
} from '../src/utils/questionBankParser.ts';

test('splitShortAnswerValueAndUnit extracts numeric answer and unit cleanly', () => {
  assert.deepEqual(splitShortAnswerValueAndUnit('14 giờ'), { value: '14', unit: 'giờ' });
  assert.deepEqual(splitShortAnswerValueAndUnit('90,1%'), { value: '90,1', unit: '%' });
  assert.deepEqual(splitShortAnswerValueAndUnit('2 275 m'), { value: '2275', unit: 'm' });
  assert.deepEqual(splitShortAnswerValueAndUnit('14,6 điểm phần trăm'), { value: '14,6', unit: 'điểm phần trăm' });
  assert.deepEqual(splitShortAnswerValueAndUnit('-3,5'), { value: '-3,5' });
});

test('parseQuestionBankFromText parses single-lesson upload across all 3 formats with bottom answer key', () => {
  const sampleText = `
I. Trắc nghiệm nhiều lựa chọn
Câu 1. Dân số nước ta hiện nay có đặc điểm nào sau đây?
A. Quy mô dân số nhỏ.
B. Quy mô dân số đông, nhiều thành phần dân tộc.
C. Tỉ lệ gia tăng tự nhiên ngày càng tăng mạnh.
D. Phân bố hoàn toàn đồng đều giữa các vùng.

Câu 2. Vùng nào sau đây có mật độ dân số cao nhất nước ta?
A. Tây Nguyên.
B. Trung du và miền núi Bắc Bộ.
C. Đồng bằng sông Hồng.
D. Duyên hải Nam Trung Bộ.

II. Trắc nghiệm Đúng/Sai
Câu 1. Cho thông tin sau:
Quy mô dân số Việt Nam vượt mốc 100 triệu người, cơ cấu dân số đang có xu hướng già hóa nhanh.
a) Việt Nam thuộc nhóm các nước đông dân hàng đầu khu vực Đông Nam Á. (Đ)
b) Tỉ lệ người trên 60 tuổi ở nước ta đang giảm dần. (S)
c) Dân số đông tạo ra thị trường tiêu thụ rộng lớn. (Đ)
d) Quá trình già hóa dân số không ảnh hưởng tới an sinh xã hội. (S)

III. Trả lời ngắn
Câu 1. Năm 2024, diện tích tự nhiên vùng A là 20 000 km², dân số là 10 triệu người. Tính mật độ dân số (người/km²).
Đáp số: 500 người/km²

ĐÁP ÁN
1.B 2.C
`;

  const result = parseQuestionBankFromText(sampleText, {
    defaultLesson: 'Bài 7: Dân số Việt Nam',
    defaultFormat: 'auto',
    idPrefix: 'b7_test',
  });

  assert.equal(result.stats.total, 4);
  assert.equal(result.stats.multiple_choice, 2);
  assert.equal(result.stats.true_false, 1);
  assert.equal(result.stats.short_answer, 1);
  assert.equal(result.stats.missingAnswers, 0);

  for (const q of result.questions) {
    assert.equal(q.lesson, 'Bài 7: Dân số Việt Nam');
    assert.equal(q.topic, getTopicForLesson('Bài 7: Dân số Việt Nam'));
    assert.equal(q.topic, 'Địa lí dân cư');
  }

  const mc1 = result.questions[0];
  assert.equal(mc1.type, 'multiple_choice');
  assert.equal(mc1.correctAnswerIndex, 1);

  const mc2 = result.questions[1];
  assert.equal(mc2.type, 'multiple_choice');
  assert.equal(mc2.correctAnswerIndex, 2);

  const tf1 = result.questions[2];
  assert.equal(tf1.type, 'true_false');
  assert.deepEqual(tf1.statements.map(s => s.isTrue), [true, false, true, false]);

  const sa1 = result.questions[3];
  assert.equal(sa1.type, 'short_answer');
  assert.equal(sa1.correctAnswer, '500');
  assert.equal(sa1.unit, 'người/km²');
});

test('parseQuestionBankFromHtml detects underlined option answers in Word HTML', () => {
  const html = `
    <p>Câu 1. Thủ đô của Việt Nam là</p>
    <p>A. Hải Phòng.</p>
    <p>B. Đà Nẵng.</p>
    <p><u>C.</u> Hà Nội.</p>
    <p>D. Cần Thơ.</p>
  `;
  const result = parseQuestionBankFromHtml(html, {
    defaultLesson: 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ',
    defaultFormat: 'multiple_choice',
    idPrefix: 'u_test',
  });
  assert.equal(result.stats.total, 1);
  assert.equal(result.stats.matchedAnswers, 1);
  const q = result.questions[0];
  assert.equal(q.type, 'multiple_choice');
  assert.equal(q.correctAnswerIndex, 2);
});

test('parseQuestionBankFromHtml parses full real CAUHOITN.docx + dapantunhien.docx with 100% accuracy', async () => {
  const qRes = await mammoth.convertToHtml({ path: 'cauhoitheobaivadangthuc/CAUHOITN.docx' });
  const aRes = await mammoth.convertToHtml({ path: 'cauhoitheobaivadangthuc/dapantunhien.docx' });

  const parsed = parseQuestionBankFromHtml(qRes.value, {
    defaultLesson: 'auto',
    defaultFormat: 'auto',
    answerHtml: aRes.value,
    idPrefix: 'real_docx_test',
  });

  assert.equal(parsed.stats.total, 146);
  assert.equal(parsed.stats.multiple_choice, 104);
  assert.equal(parsed.stats.true_false, 22);
  assert.equal(parsed.stats.short_answer, 20);
  assert.equal(parsed.stats.matchedAnswers, 146);
  assert.equal(parsed.stats.missingAnswers, 0);
  assert.equal(parsed.warnings.length, 0);
  assert.equal(parsed.stats.byLesson['Bài 1: Vị trí địa lí và phạm vi lãnh thổ'], 40);
  assert.equal(parsed.stats.byLesson['Bài 2: Thiên nhiên nhiệt đới ẩm gió mùa'], 42);
  assert.equal(parsed.stats.byLesson['Bài 3: Sự phân hoá đa dạng của thiên nhiên'], 40);
  assert.equal(parsed.stats.byLesson['Bài 5: Vấn đề sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường'], 24);
});

test('analyzeBankAnswerHealth flags default-A batches and applyAnswerKeyToQuestions repairs them', () => {
  const rawWithoutKey = Array.from({ length: 8 }, (_, i) => `
Câu ${i + 1}. Câu hỏi thử nghiệm số ${i + 1} về vị trí địa lí nước ta?
A. Đáp án A.
B. Đáp án B.
C. Đáp án C.
D. Đáp án D.
`).join('\n');

  const parsed = parseQuestionBankFromText(rawWithoutKey, {
    defaultLesson: 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ',
    defaultFormat: 'multiple_choice',
    idPrefix: 'nokey_test',
  });

  assert.equal(parsed.stats.missingAnswers, 8);
  assert.ok(parsed.questions.every(q => q.needsAnswerReview === true));

  const healthBefore = analyzeBankAnswerHealth(parsed.questions);
  assert.equal(healthBefore.hasCriticalIssues, true);
  assert.equal(healthBefore.mcDefaultASuspect, true);

  const repaired = applyAnswerKeyToQuestions(parsed.questions, {
    answerText: '1.B 2.C 3.D 4.A 5.B 6.C 7.D 8.B',
  });
  assert.equal(repaired.matchedCount, 8);
  assert.deepEqual(
    repaired.questions.map(q => (q.type === 'multiple_choice' ? q.correctAnswerIndex : -1)),
    [1, 2, 3, 0, 1, 2, 3, 1]
  );

  const healthAfter = analyzeBankAnswerHealth(repaired.questions);
  assert.equal(healthAfter.hasCriticalIssues, false);
  assert.equal(healthAfter.mcDefaultASuspect, false);
});

test('matchLessonHeading recognizes spaced PDF headings, standalone titles, and Grade 10/11 headings', () => {
  assert.equal(matchLessonHeading('B À I 2 4. KHAI THÁC THẾ MẠNH Ở TRUNG DU VÀ MIỀN NÚI BẮC BỘ'), 'Bài 24: Khai thác thế mạnh ở Trung du và miền núi Bắc Bộ');
  assert.equal(matchLessonHeading('ĐÔ THỊ HÓA'), 'Bài 9: Đô thị hoá');
  assert.equal(matchLessonHeading('VÙNG ĐÔNG NAM BỘ'), 'Bài 30: Phát triển kinh tế - xã hội ở Đông Nam Bộ');
  assert.equal(matchLessonHeading('Câu 1. Vùng Đông Nam Bộ có thế mạnh nào?'), null);
  assert.equal(matchLessonHeading('Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu'), 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu');
  assert.equal(matchLessonHeading('Bài 9. Khí quyển, các yếu tố khí hậu'), 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu');
  assert.equal(matchLessonHeading('Bài 19. Kinh tế Hoa Kỳ'), 'Địa 11 - Bài 19: Kinh tế Hoa Kỳ');
  assert.equal(matchLessonHeading('Bài 5. Thực hành', 11), 'Địa 11 - Bài 5: Thực hành: Viết báo cáo về nền kinh tế tri thức');
  assert.equal(matchLessonHeading('Bài 5. Chuyển động Trái Đất', 10), 'Địa 10 - Bài 5: Hệ quả địa lí các chuyển động của Trái Đất');
});

test('parseQuestionBankFromText preserves all 200 questions even with mid-file answer sections and compact formatting', () => {
  const sections: string[] = [];
  for (let s = 0; s < 10; s++) {
    const start = s * 20 + 1;
    const qs = Array.from({ length: 20 }, (_, i) => {
      const n = start + i;
      return `Câu ${n}) Nội dung câu hỏi số ${n} về địa lí Việt Nam?\nA.Phương án A${n} B.Phương án B${n} C.Phương án C${n} D.Phương án D${n}\nĐáp án: B`;
    }).join('\n');
    sections.push(`CHUYÊN ĐỀ ${s + 1}\n${qs}\nĐÁP ÁN\n1.B 2.B`);
  }
  const parsed = parseQuestionBankFromText(sections.join('\n\n'), {
    defaultLesson: 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ',
    defaultFormat: 'multiple_choice',
    idPrefix: 'bulk200',
  });
  assert.equal(parsed.stats.total, 200);
  assert.equal(parsed.stats.multiple_choice, 200);
  assert.equal(parsed.stats.missingAnswers, 0);
});

test('parseQuestionBankFromHtml extracts Word MC option tables and plain-numbered short-answer questions', () => {
  const htmlMcTable = `
    <p>Câu 1. Thủ đô của Việt Nam là thành phố nào?</p>
    <table>
      <tr><td><u>A.</u> Hà Nội</td><td>B. Hải Phòng</td></tr>
      <tr><td>C. Đà Nẵng</td><td>D. Cần Thơ</td></tr>
    </table>
  `;
  const mcParsed = parseQuestionBankFromHtml(htmlMcTable, {
    defaultLesson: 'Bài 1: Vị trí địa lí và phạm vi lãnh thổ',
    defaultFormat: 'multiple_choice',
    idPrefix: 'mctbl',
  });
  assert.equal(mcParsed.stats.total, 1);
  assert.equal(mcParsed.questions[0].type, 'multiple_choice');
  if (mcParsed.questions[0].type === 'multiple_choice') {
    assert.equal(mcParsed.questions[0].correctAnswerIndex, 0);
    assert.deepEqual(mcParsed.questions[0].options, ['Hà Nội', 'Hải Phòng', 'Đà Nẵng', 'Cần Thơ']);
  }

  const plainNumbered = Array.from({ length: 5 }, (_, i) => `${i + 1}. Tính nhiệt độ tại đỉnh núi cao ${1000 + i * 200} m?\nĐáp số: ${20 - i} °C`).join('\n');
  const saParsed = parseQuestionBankFromText(plainNumbered, {
    defaultLesson: 'Địa 10 - Bài 9: Khí quyển, các yếu tố khí hậu',
    defaultFormat: 'short_answer',
    idPrefix: 'plain5',
  });
  assert.equal(saParsed.stats.total, 5);
  assert.equal(saParsed.stats.short_answer, 5);
});
