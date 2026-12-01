
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const app = express()
const PORT = 3000

app.use(cors({
  origin: 'http://localhost:5173'
}))

app.use(express.json({ limit: '20kb' }))

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })
  : null

// Kiểm tra máy chủ
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    aiConnected: Boolean(openai)
  })
})

// Trợ lý AI văn hóa Đắk Lắk
app.post('/api/chat', async (req, res) => {
  try {
    if (!openai) {
      return res.status(503).json({
        error: 'Máy chủ chưa được cấu hình API key.'
      })
    }

const {
  message,
  history = [],
  knowledge = []
} = req.body
    if (
      typeof message !== 'string' ||
      !message.trim() ||
      message.length > 2000
    ) {
      return res.status(400).json({
        error: 'Câu hỏi không hợp lệ hoặc quá dài.'
      })
    }

    const safeHistory = Array.isArray(history)
      ? history.slice(-8).filter(item =>
          item &&
          ['user', 'assistant'].includes(item.role) &&
          typeof item.content === 'string'
        )
      : []
const knowledgeContext = Array.isArray(knowledge)
  ? knowledge.slice(0, 30).map(item => {
      if (!item || typeof item !== 'object') return ''

      return `
Địa điểm hoặc chủ đề: ${String(item.name || '').slice(0, 150)}
Từ khóa: ${
  Array.isArray(item.keywords)
    ? item.keywords.slice(0, 20).join(', ')
    : ''
}
Thông tin: ${String(item.information || '').slice(0, 3000)}
Nguồn tham khảo: ${
  Array.isArray(item.sources)
    ? item.sources.slice(0, 5).map(source =>
        `${source.title}: ${source.url}`
      ).join('\n')
    : ''
}
`
    }).filter(Boolean).join('\n')
  : ''
    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5.5',
      instructions: `
Bạn là trợ lý AI của dự án Bản đồ văn hóa Đắk Lắk.

Nhiệm vụ:
- Giải thích lịch sử, văn hóa, kiến trúc và di sản.
- Trả lời bằng tiếng Việt rõ ràng, dễ hiểu.
- Ưu tiên nội dung liên quan đến Đắk Lắk và Tây Nguyên.
- Phân biệt rõ thông tin đã được xác minh và thông tin cần kiểm chứng.
- Không tự bịa số liệu, địa chỉ, sự kiện, nguồn tham khảo hoặc bản dịch tiếng Êđê.
- Nếu không chắc chắn, hãy nói rõ điều đó.
- Trình bày thân thiện, có tiêu đề khi cần thiết.
DỮ LIỆU TRI THỨC CỦA DỰ ÁN:

${knowledgeContext}

NGUYÊN TẮC SỬ DỤNG:
- Ưu tiên sử dụng dữ liệu tri thức được cung cấp khi câu hỏi liên quan.
- Trả lời đúng trọng tâm, giải thích rõ ràng và có chiều sâu.
- Không tự bịa thông tin lịch sử, số liệu, địa chỉ hoặc phong tục.
- Nếu dữ liệu chưa đủ để trả lời, hãy nói rõ cần kiểm chứng thêm.
- Phân biệt thông tin về người Êđê, M’nông và các cộng đồng dân tộc khác.
- Không nhầm lẫn các địa điểm có tên hoặc đặc điểm văn hóa gần nhau.
- Không tạo ra bản dịch tiếng Êđê nếu chưa có tư liệu đáng tin cậy.
- Khi phù hợp, nêu tên nguồn tham khảo có trong dữ liệu.
      `,
      input: [
        ...safeHistory.map(item => ({
          role: item.role,
          content: item.content
        })),
        {
          role: 'user',
          content: message.trim()
        }
      ]
    })

    res.json({
      reply: response.output_text
    })

  } catch (error) {
    console.error('AI API error:', error.message)

    res.status(500).json({
      error: 'Không thể kết nối trợ lý AI lúc này.'
    })
  }
})

app.listen(PORT, () => {
  console.log(`AI Server đang chạy tại http://localhost:${PORT}`)
})
