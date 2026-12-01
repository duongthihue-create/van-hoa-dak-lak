
import { useState } from 'react'
import {
  Send,
  Bot,
  User,
  Sparkles
} from 'lucide-react'

import { answerCulturalQuestion } from '../data/culturalAssistant'
import '../styles/AIAssistant.css'

const suggestions = [
  'Lịch sử hình thành Buôn Akŏ Dhông?',
  'Kiến trúc nhà dài Êđê có gì đặc sắc?',
  'Văn hóa cồng chiêng có ý nghĩa gì?',
  'Nghệ thuật kể khan của người Êđê là gì?',
  'Buôn Đôn có những giá trị văn hóa nào?',
  'Buôn Jun có đặc điểm văn hóa gì?',
  'Buôn Kli A nổi bật với phong tục nào?',
  'Buôn Tơng Jǔ nổi tiếng với nghề truyền thống nào?',
  'Tháp Yang Prông có giá trị lịch sử ra sao?',
  'Nghề dệt thổ cẩm Êđê có gì đặc sắc?',
  'Văn hóa mẫu hệ của người Êđê là gì?',
  'Rượu cần có ý nghĩa như thế nào trong đời sống cộng đồng?'
]

const initialMessage = {
  role: 'assistant',
  content:
    'Xin chào! Tôi là trợ lý khám phá văn hóa Đắk Lắk. Hãy đặt câu hỏi về lịch sử, di sản, kiến trúc, phong tục và văn hóa các dân tộc Tây Nguyên. Tôi sẽ hỗ trợ bạn tìm hiểu.'
}

function AIAssistant() {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([initialMessage])
  const [isTyping, setIsTyping] = useState(false)

  // Xử lý gửi câu hỏi và nhận câu trả lời offline.

const handleSendQuestion = (text) => {
  const cleanText = String(text || '').trim()

  if (!cleanText || isTyping) return

  // Lấy toàn bộ lịch sử câu hỏi để duy trì ngữ cảnh.
const previousQuestion = [...messages]
  .reverse()
  .find(message => message.role === 'user')?.content || ''

  setMessages(prev => [
    ...prev,
    {
      role: 'user',
      content: cleanText
    }
  ])

  setQuestion('')
  setIsTyping(true)

  setTimeout(() => {
    const reply = answerCulturalQuestion(
      cleanText,
      previousQuestion
    )

    setMessages(prev => [
      ...prev,
      {
        role: 'assistant',
        content: reply
      }
    ])

    setIsTyping(false)
  }, 500)
}

// Bắt đầu cuộc trò chuyện mới.
const startNewChat = () => {
  if (isTyping) return

  setMessages([initialMessage])
  setQuestion('')
}
// Gửi câu hỏi từ ô nhập liệu.
const handleSend = () => {
  handleSendQuestion(question)
}

  // Chuyển URL trong câu trả lời thành liên kết có thể nhấn.
  const renderMessageContent = (content) => {
    const urlRegex = /(https?:\/\/[^\s<>"']+)/g

    return String(content || '').split(urlRegex).map((part, index) => {
      if (/^https?:\/\//i.test(part)) {
        const url = part.replace(/[.,;!?]+$/, '')
        const punctuation = part.slice(url.length)

        return (
          <span key={index}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="message-source-link"
            >
              {url}
            </a>
            {punctuation}
          </span>
        )
      }

      return part
    })
  }

  return (
    <section className="ai-page" id="ai-assistant">
      <div className="ai-heading">
        <span className="tag">TRÍ TUỆ NHÂN TẠO</span>

        <h1>Trợ lý AI văn hóa Đắk Lắk</h1>

        <p>
          Kết nối tri thức, khám phá di sản và lan tỏa
          bản sắc văn hóa Tây Nguyên.
        </p>
      </div>

      <div className="ai-chat">
        <div className="ai-chat-header">
          <div className="ai-avatar">
            <Bot size={25} />
          </div>

          <div>
            <strong>Trợ lý văn hóa AI</strong>
            <span>Trợ lý khám phá di sản Đắk Lắk</span>
          </div>

          <div className="ai-header-actions">
            <button
              className="new-chat-button"
              onClick={startNewChat}
              disabled={isTyping}
            >
              Cuộc trò chuyện mới
            </button>

            <Sparkles className="ai-sparkle" />
          </div>
        </div>

        <div className="ai-messages">
          {messages.map((message, index) => (
            <div
              className={`ai-message ${message.role}`}
              key={index}
            >
              <div className="message-avatar">
                {message.role === 'assistant'
                  ? <Bot size={19} />
                  : <User size={19} />}
              </div>

              <div className="message-content">
                {renderMessageContent(message.content)}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="ai-message assistant">
              <div className="message-avatar">
                <Bot size={19} />
              </div>

              <div className="message-content typing-indicator">
                Trợ lý AI đang suy nghĩ...
              </div>
            </div>
          )}
        </div>

        <div className="ai-suggestions">
          <strong>Gợi ý khám phá</strong>

          <div className="suggestion-list">
            {suggestions.map((item, index) => (
              <button
                key={index}
                onClick={() => handleSendQuestion(item)}
                disabled={isTyping}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="ai-input-area">
          <input
            type="text"
            placeholder="Đặt câu hỏi về văn hóa Đắk Lắk..."
            value={question}
            maxLength={2000}
            disabled={isTyping}
            onChange={event => setQuestion(event.target.value)}
            onKeyDown={event => {
              if (event.key === 'Enter') {
                handleSend()
              }
            }}
          />

          <button
            onClick={handleSend}
            disabled={!question.trim() || isTyping}
            aria-label="Gửi câu hỏi"
          >
            <Send size={19} />
          </button>
        </div>

        <p className="ai-note">
          Trợ lý đang sử dụng kho tri thức văn hóa nội bộ.
          Nội dung cần được đối chiếu với các nguồn tư liệu đáng tin cậy.
        </p>
      </div>
    </section>
  )
}

export default AIAssistant
