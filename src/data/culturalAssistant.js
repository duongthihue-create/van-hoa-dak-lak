
import culturalData from './culturalData'

// 1. Chuẩn hóa văn bản tiếng Việt.
function normalizeText(value = '') {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// 2. Nhận diện các nhóm ý định.

const intents = {
  history: [
    'lich su', 'hinh thanh', 'ra doi',
    'co tu bao gio', 'nguon goc',
    'qua trinh hinh thanh', 'lich su hinh thanh',
    'xuat hien tu khi nao', 'hinh thanh tu khi nao',
    'duoc thanh lap khi nao', 'co tu thoi nao'
  ],

  location: [
    'o dau', 'vi tri', 'dia chi',
    'thuoc xa nao', 'nam o dau',
    'khu vuc nao', 'thuoc tinh nao',
    'nam tai dau', 'toa lac o dau'
  ],

  architecture: [
    'kien truc', 'nha dai', 'dac diem kien truc',
    'cau truc', 'xay dung', 'vat lieu',
    'thiet ke', 'khong gian kien truc',
    'ket cau', 'hinh dang cong trinh'
  ],

  culture: [
    'van hoa', 'phong tuc', 'tap quan',
    'le hoi', 'nghi le', 'ban sac',
    'doi song', 'sinh hoat cong dong',
    'truyen thong', 'net dac sac'
  ],

  meaning: [
    'y nghia', 'gia tri', 'vai tro',
    'tam quan trong', 'gia tri lich su',
    'gia tri van hoa', 'thong diep'
  ],

  tourism: [
    'du lich', 'tham quan', 'trai nghiem',
    'kham pha', 'co gi hay', 'tham gia',
    'hoat dong du lich', 'diem den',
    'tham quan duoc gi', 'co the lam gi'
  ],

  craft: [
    'nghe truyen thong', 'nghe thu cong',
    'det vai', 'det tho cam', 'san pham thu cong',
    'nghe det', 'ky thuat det',
    'nghe lam gom', 'che tac thu cong'
  ]
}


const intentNames = {
  history: 'Lịch sử',
  location: 'Vị trí địa lý',
  architecture: 'Kiến trúc',
  culture: 'Văn hóa và phong tục',
  meaning: 'Giá trị và ý nghĩa',
  tourism: 'Du lịch và trải nghiệm',
  craft: 'Nghề truyền thống'
}

// 3. Ánh xạ ý định với trường dữ liệu.
const fieldMap = {
  history: ['history'],
  location: ['location'],
  architecture: ['architecture'],
  culture: ['culture', 'customs'],
  meaning: ['meaning', 'significance', 'culture'],
  tourism: ['tourism'],
  craft: ['craft', 'customs', 'culture']
}

// 4. Nhận diện ý định câu hỏi.
function detectIntent(question) {
  const normalized = normalizeText(question)

  return Object.entries(intents)
    .filter(([, keywords]) =>
      keywords.some(keyword =>
        normalized.includes(keyword)
      )
    )
    .map(([intent]) => intent)
}

// 5. Lấy tên và từ khóa của địa điểm.
function getItemTerms(item) {
  return [
    item.name,
    ...(Array.isArray(item.aliases) ? item.aliases : []),
    ...(Array.isArray(item.keywords) ? item.keywords : [])
  ]
    .filter(Boolean)
    .map(normalizeText)
    .filter(Boolean)
}

// 6. Tính điểm phù hợp với dữ liệu.

function calculateScore(question, item) {
  const normalizedQuestion = normalizeText(question)
  const questionWords = normalizedQuestion.split(' ')
  const name = normalizeText(item.name)

  let score = 0

  // Tên địa điểm được ưu tiên cao nhất.
  if (name && normalizedQuestion.includes(name)) {
    score += 100
  }

  // Bí danh có độ ưu tiên cao.
  for (const alias of item.aliases || []) {
    const normalizedAlias = normalizeText(alias)

    if (
      normalizedAlias.length > 2 &&
      normalizedQuestion.includes(normalizedAlias)
    ) {
      score += 60
    }
  }

  // Từ khóa riêng của địa điểm.
  for (const keyword of item.keywords || []) {
    const normalizedKeyword = normalizeText(keyword)

    if (!normalizedKeyword) continue

    const words = normalizedKeyword.split(' ')

    if (normalizedQuestion.includes(normalizedKeyword)) {
      score += words.length > 1 ? 12 : 5
      continue
    }

    const matchedWords = words.filter(word =>
      word.length > 2 &&
      questionWords.includes(word)
    )

    if (matchedWords.length > 0) {
      score += (matchedWords.length / words.length) * 2
    }
  }

  return score
}


// 7. Tìm địa điểm từ câu hỏi trước đó.


function findContextItem(previousQuestion) {
  if (!previousQuestion) return null

  const normalized = normalizeText(previousQuestion)

  // Chỉ dùng tên chính thức và bí danh để xác định ngữ cảnh.
  // Không dùng keywords chung như "lịch sử", "văn hóa".
  const matches = culturalData.flatMap(item => {
    const terms = [
      item.name,
      ...(item.aliases || [])
    ]

    return terms
      .map(term => ({
        item,
        term: normalizeText(term)
      }))
      .filter(match =>
        match.term.length > 2 &&
        normalized.includes(match.term)
      )
  })

  matches.sort((a, b) =>
    b.term.length - a.term.length
  )

  return matches.length > 0
    ? matches[0].item
    : null
}



// 8. Nhận diện câu hỏi nối tiếp.

function isFollowUpQuestion(question) {
  const text = normalizeText(question)

  const patterns = [
    'con',
    'noi nay',
    'dia diem nay',
    'cho nay',
    'lang nay',
    'buon nay',
    'o do',
    'tai day',
    'con o do',
    'con noi nay',
    'con dia diem nay',
    'lich su cua',
    'lich su noi nay',
    'kien truc cua',
    'kien truc noi nay',
    'van hoa cua',
    'van hoa noi nay',
    'y nghia cua',
    'dac diem cua',
    'dac diem noi nay',
    'noi ro hon',
    'ke them',
    'tim hieu them',
    'vi tri cua',
    'phong tuc cua',
    'du lich o day',
    'cong trinh ay',
    'noi ay',
    'dia diem ay',
    'o day co gi',
    'tai noi nay'
  ]

  return patterns.some(pattern =>
    text === pattern ||
    text.startsWith(pattern + ' ') ||
    text.endsWith(' ' + pattern)
  )
}


// 9. Lấy nội dung từ trường dữ liệu.
function getFieldContent(item, fields) {
  const contents = []

  for (const field of fields) {
    const value = item[field]

    if (typeof value === 'string' && value.trim()) {
      contents.push(value.trim())
    } else if (
      Array.isArray(value) &&
      value.length > 0
    ) {
      contents.push(
        value
          .filter(part => typeof part === 'string')
          .join('\n')
      )
    }
  }

  return [...new Set(contents)].join('\n\n')
}

// 10. Tạo nội dung trả lời theo ý định.
function buildItemAnswer(item, detectedIntents) {
  const sections = []

  if (detectedIntents.length === 0) {
    sections.push(
      item.information ||
      'Chưa có nội dung tổng quan cho chủ đề này.'
    )
  } else {
    for (const intent of detectedIntents) {
      const fields = fieldMap[intent] || []
      let content = getFieldContent(item, fields)

      // Chỉ dùng thông tin tổng quan khi chưa có trường riêng.
      if (!content && intent === 'meaning') {
        content = item.information || ''
      }

      if (!content && intent === 'craft') {
        content = item.information || ''
      }

      if (!content && intent === 'culture') {
        content = item.information || ''
      }

      if (content) {
        sections.push(
          `🔎 ${intentNames[intent]}\n${content}`
        )
      }
    }

    if (sections.length === 0) {
      sections.push(
        item.information ||
        'Kho tri thức hiện chưa có nội dung chi tiết cho câu hỏi này.'
      )
    }
  }

  return sections.join('\n\n')
}

// 11. Lấy nguồn tham khảo.
function getSources(item) {
  return (item.sources || [])
    .filter(source =>
      source.title &&
      source.url &&
      /^https?:\/\//i.test(source.url)
    )
    .map(source => `• ${source.title}: ${source.url}`)
    .join('\n')
}

// 12. Xử lý hội thoại thông thường.
function answerConversation(question) {
  const text = normalizeText(question)

  const greetings = [
    'xin chao',
    'chao ban',
    'chao',
    'hello',
    'hi',
    'hey'
  ]

  if (greetings.some(word =>
    text === word || text.startsWith(word + ' ')
  )) {
    return 'Xin chào! Mình là Trợ lý khám phá văn hóa Đắk Lắk. Mình có thể giúp bạn tìm hiểu về lịch sử, di sản, kiến trúc, phong tục, lễ hội và bản sắc các dân tộc Tây Nguyên. Bạn muốn khám phá điều gì hôm nay?'
  }

  if (
    text.includes('ban la ai') ||
    text.includes('ten ban la gi') ||
    text.includes('ban la gi')
  ) {
    return 'Mình là Trợ lý khám phá văn hóa Đắk Lắk, được xây dựng để hỗ trợ tra cứu thông tin về các địa điểm, di sản và giá trị văn hóa của vùng đất Tây Nguyên.'
  }

  if (
    text.includes('ban lam duoc gi') ||
    text.includes('co the giup gi') ||
    text.includes('chuc nang cua ban')
  ) {
    return 'Mình có thể hỗ trợ bạn tìm hiểu:\n• Lịch sử các địa điểm văn hóa.\n• Kiến trúc nhà dài và công trình truyền thống.\n• Phong tục, tập quán và lễ hội.\n• Nghề thủ công, dệt thổ cẩm.\n• Giá trị văn hóa của các cộng đồng dân tộc tại Đắk Lắk.'
  }

  if (
    text.includes('cam on') ||
    text === 'thanks' ||
    text === 'thank you'
  ) {
    return 'Rất vui vì có thể giúp bạn! Nếu muốn tìm hiểu thêm về văn hóa Đắk Lắk, bạn cứ đặt câu hỏi nhé.'
  }

  if (
    text.includes('tam biet') ||
    text.includes('hen gap lai') ||
    text === 'bye'
  ) {
    return 'Cảm ơn bạn đã khám phá văn hóa Đắk Lắk cùng mình. Hẹn gặp lại trong hành trình tìm hiểu những giá trị văn hóa Tây Nguyên!'
  }

  if (
    text.includes('ban co khoe khong') ||
    text.includes('khoe khong')
  ) {
    return 'Mình luôn sẵn sàng hỗ trợ bạn khám phá kiến thức. Hôm nay bạn muốn tìm hiểu địa điểm văn hóa nào?'
  }

  return null
}

// 13. Hàm trả lời chính.

function findExplicitItem(question) {
  const normalized = normalizeText(question)

  const matches = culturalData.flatMap(item => {
    const terms = [
      item.name,
      ...(item.aliases || [])
    ]

    return terms
      .map(term => ({
        item,
        term: normalizeText(term)
      }))
      .filter(match =>
        match.term.length > 2 &&
        normalized.includes(match.term)
      )
  })

  matches.sort((a, b) =>
    b.term.length - a.term.length
  )

  return matches.length > 0
    ? matches[0].item
    : null
}

export function answerCulturalQuestion(
  question,
  previousQuestion = ''
) {
  const text = String(question || '').trim()

  if (!text) {
    return 'Bạn hãy nhập câu hỏi để mình hỗ trợ tìm hiểu nhé.'
  }

  const conversationReply = answerConversation(text)

  if (conversationReply) {
    return conversationReply
  }

  // Xác định ý định câu hỏi.
  const detectedIntents = detectIntent(text)

 
// 1. Ưu tiên địa điểm được gọi tên trực tiếp.
let targetItem = findExplicitItem(text)

// 2. Nếu là câu hỏi nối tiếp, giữ địa điểm ở lượt trước.
if (!targetItem && isFollowUpQuestion(text)) {
  targetItem = findContextItem(previousQuestion)
}

// 3. Nếu vẫn chưa xác định được, mới tìm theo từ khóa.
if (!targetItem) {
  targetItem = findContextItem(text)
}


  // Trả lời theo ngữ cảnh địa điểm.
  if (targetItem) {
    const answer = buildItemAnswer(
      targetItem,
      detectedIntents
    )

    const sources = getSources(targetItem)

    return [
      `📍 ${targetItem.name}`,
      answer,
      sources ? `📚 Nguồn tham khảo:\n${sources}` : ''
    ]
      .filter(Boolean)
      .join('\n\n')
  }

  // Tìm kiếm dữ liệu văn hóa.
  const results = culturalData
    .map(item => ({
      item,
      score: calculateScore(text, item)
    }))
    .filter(result => result.score >= 8)
    .sort((a, b) => b.score - a.score)

  if (results.length === 0) {
    return [
      'Mình chưa tìm thấy thông tin phù hợp trong kho tri thức hiện tại.',
      '',
      'Bạn có thể thử hỏi cụ thể hơn về:',
      '• Lịch sử Buôn Akŏ Dhông.',
      '• Kiến trúc nhà dài Êđê.',
      '• Văn hóa cồng chiêng.',
      '• Nghề dệt thổ cẩm.',
      '• Tháp Yang Prông.',
      '',
      'Mình sẽ không tự suy đoán khi chưa có dữ liệu đáng tin cậy.'
    ].join('\n')
  }

  const bestScore = results[0].score

  const bestResults = results
    .filter(result =>
      result.score >= Math.max(8, bestScore * 0.65)
    )
    .slice(0, 2)

  return bestResults
    .map(({ item }) => {
      const answer = buildItemAnswer(
        item,
        detectedIntents
      )

      const sources = getSources(item)

      return [
        `📍 ${item.name}`,
        answer,
        sources ? `📚 Nguồn tham khảo:\n${sources}` : ''
      ]
        .filter(Boolean)
        .join('\n\n')
    })
    .join('\n\n──────────────────\n\n')
}
