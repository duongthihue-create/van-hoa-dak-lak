
import { useState } from 'react'
import './App.css'
import CulturalMap from './pages/CulturalMap'
import HeritageLibrary from './pages/HeritageLibrary'
import AIAssistant from './pages/AIAssistant'
const translations = {
  vi: {
    home: 'Trang chủ',
    map: 'Bản đồ văn hóa',
    library: 'Kho di sản',
    narration: 'Thuyết minh Êđê – Việt',
    assistant: 'Trợ lý AI',
    explore: 'Khám phá văn hóa Đắk Lắk',
tag: 'HÀNH TRÌNH KHÁM PHÁ',
introTitle: 'Không gian văn hóa Đắk Lắk',
introDescription: 'Một không gian số kết nối di sản, ngôn ngữ, giáo dục và các thế hệ.',
featureMap: 'Bản đồ văn hóa',
featureMapDesc: 'Khám phá các địa điểm văn hóa trên bản đồ tương tác.',
featureLibrary: 'Kho di sản',
featureLibraryDesc: 'Tìm hiểu phong tục, lễ hội, kiến trúc và đời sống văn hóa.',
featureNarration: 'Thuyết minh song ngữ',
featureNarrationDesc: 'Trải nghiệm nội dung Êđê – Việt qua âm thanh và video.',
featureAI: 'Trợ lý AI văn hóa',
featureAIDesc: 'Hỗ trợ tìm hiểu và giải đáp câu hỏi về văn hóa địa phương.'
  },
  ede: {
    home: 'Trang chủ',
    map: 'Bản đồ văn hóa',
    library: 'Kho di sản',
    narration: 'Thuyết minh Êđê – Việt',
    assistant: 'Trợ lý AI',
   explore: 'Khám phá văn hóa Đắk Lắk',
tag: 'HÀNH TRÌNH KHÁM PHÁ',
introTitle: 'Không gian văn hóa Đắk Lắk',
introDescription: 'Một không gian số kết nối di sản, ngôn ngữ, giáo dục và các thế hệ.',
featureMap: 'Bản đồ văn hóa',
featureMapDesc: 'Khám phá các địa điểm văn hóa trên bản đồ tương tác.',
featureLibrary: 'Kho di sản',
featureLibraryDesc: 'Tìm hiểu phong tục, lễ hội, kiến trúc và đời sống văn hóa.',
featureNarration: 'Thuyết minh song ngữ',
featureNarrationDesc: 'Trải nghiệm nội dung Êđê – Việt qua âm thanh và video.',
featureAI: 'Trợ lý AI văn hóa',
featureAIDesc: 'Hỗ trợ tìm hiểu và giải đáp câu hỏi về văn hóa địa phương.'
  }
}
function App() {
  const [language, setLanguage] = useState('vi')

  const isEde = language === 'ede'
const t = translations[language]
  const toggleLanguage = () => {
    setLanguage(isEde ? 'vi' : 'ede')
  }

  return (
    <div className="website">
      <header className="header">
        <div className="logo">
          <span>🌿</span>
          <div>
            <h2>VĂN HÓA ĐẮK LẮK</h2>
            <small>Kết nối di sản – Lan tỏa bản sắc</small>
          </div>
        </div>

       <nav className="menu">
  <a href="#">{t.home}</a>
  <a href="#cultural-map">{t.map}</a>
  <a href="#heritage-library">{t.library}</a>
  <a href="#">{t.narration}</a>
  <a href="#ai-assistant">{t.assistant}</a>
</nav>

        <button
          className="language"
          onClick={toggleLanguage}
          aria-label="Chuyển đổi ngôn ngữ"
        >
          {isEde ? 'ÊĐ | VI' : 'VI | ÊĐ'}
        </button>
      </header>

    <main>

  {/* BANNER ĐẦU TRANG */}
  <section className="hero">

<div className="hero-content">
  <span className="tag">KHÁM PHÁ DI SẢN TÂY NGUYÊN</span>

  <p className="hero-description">
    Khám phá di sản, kiến trúc nhà dài, phong tục
    và những giá trị văn hóa đặc sắc của các dân tộc
    tại Đắk Lắk qua bản đồ số tương tác.
  </p>

  <div className="hero-buttons">
    <button
      className="primary-button"
      onClick={() =>
        document.getElementById('cultural-map')?.scrollIntoView({
          behavior: 'smooth'
        })
      }
    >
      Khám phá bản đồ →
    </button>

    <button
      className="secondary-button"
      onClick={() =>
        document.getElementById('heritage-library')?.scrollIntoView({
          behavior: 'smooth'
        })
      }
    >
      Tìm hiểu di sản
    </button>
  </div>
</div>
  </section>

{/* VIDEO GIỚI THIỆU VĂN HÓA */}
<section className="intro-video">
  <div className="video-heading">
    <span>KHÁM PHÁ DI SẢN</span>
    <h2>Văn hóa truyền thống của người Ê-Đê</h2>
    <p>
      Cùng tìm hiểu những giá trị văn hóa đặc sắc,
      phong tục và bản sắc truyền thống của cộng đồng Ê-Đê.
    </p>
  </div>

  <div className="video-frame">
    <iframe
      src="https://www.youtube.com/embed/Li4t6I0xJ34"
      title="Giới thiệu về Văn hóa truyền thống của người Ê-Đê"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    ></iframe>
  </div>
</section>

{/* BẢN ĐỒ VĂN HÓA */}
<CulturalMap />


  {/* KHO DI SẢN */}
  <HeritageLibrary />
{/* TRỢ LÝ AI */}
<AIAssistant />
  {isEde && (
    <div className="intro">
      <p>
        Chế độ Êđê: Bản dịch đang được bổ sung và
        kiểm chứng bởi người am hiểu ngôn ngữ Êđê.
      </p>
    </div>
  )}

  {/* CÁC PHẦN CÒN LẠI CỦA TRANG CHỦ GIỮ NGUYÊN Ở ĐÂY */}

</main>

      <footer className="footer">
  <div className="footer-content">
    <div className="footer-brand">
      <h3>BẢN ĐỒ VĂN HÓA ĐẮK LẮK</h3>
      <p>
        Kết nối di sản – Gìn giữ ngôn ngữ – Lan tỏa bản sắc.
      </p>
    </div>

    <div className="footer-project">
      <h4>THÔNG TIN DỰ ÁN</h4>
      <p>
        Tên đề tài: Bản đồ văn hóa Đắk Lắk tích hợp AI
        và thuyết minh song ngữ Êđê – Việt.
      </p>
      <p>Đơn vị: PTDTNT THPT N’Trang Lơng</p>
    </div>

    <div className="footer-authors">
      <h4>NHÓM THỰC HIỆN</h4>
      <p>Dương Thị Huệ – Lớp 12A3</p>
      <p>Y’ Sô Riam Kbuôr – Lớp 12A3</p>
      <p>Giáo viên hướng dẫn: Đinh Thị Huyền Trang</p>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2026 – Dự án nghiên cứu khoa học học sinh</p>
  </div>
</footer>
    </div>
  )
}

export default App
