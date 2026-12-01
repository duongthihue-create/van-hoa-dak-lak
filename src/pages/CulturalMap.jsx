
import { useState, useEffect } from 'react'
import {
  MapPin,
  Landmark,
  Building2,
  BookOpen,
  History,
  Palette,
  Users,
  Camera,
  Video,
  BookMarked,
  Compass,
  Sparkles,
  Languages
} from 'lucide-react'
import culturalPlaces from '../data/culturalPlaces'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import '../styles/CulturalMap.css'

const basePlaces = [  {
  id: 1,
  name: 'Bảo tàng Đắk Lắk',
  category: 'Bảo tàng',
  architectureTitle: 'Không gian kiến trúc và trưng bày',
cultureTitle: 'Giá trị lịch sử và văn hóa',
  position: [12.6758, 108.0443],
  description:
    'Không gian tìm hiểu lịch sử và văn hóa các dân tộc tại Đắk Lắk.',
  significance:
    'Đây là địa điểm được lựa chọn làm hồ sơ mẫu cho hệ thống bản đồ văn hóa. Nội dung giới thiệu chi tiết sẽ được bổ sung sau khi đối chiếu với tư liệu chính thống.',
  address: 'Thông tin địa chỉ đang được cập nhật.',
  language: 'Tiếng Việt – Êđê',
  media: 'Hình ảnh và video tư liệu đang được bổ sung.',

  image: '/images/bao-tang-dak-lak.jpg',
  imageTitle: 'Toàn cảnh Bảo tàng Đắk Lắk',

  gallery: [
    {
      src: '/images/bao-tang/kien-truc.jpg',
      title: 'Kiến trúc Bảo tàng Đắk Lắk',
      category: 'Kiến trúc'
    },
    {
      src: '/images/hien-vat/hien-vat-1.jpg',
      title: 'Hiện vật văn hóa',
      category: 'Hiện vật'
    },
    {
      src: '/images/khong-gian/trung-bay.jpg',
      title: 'Không gian trưng bày',
      category: 'Không gian'
    }
  ],

video: '/videos/bao-tang-dak-lak.mp4',

sources: [
  {
    title: 'Bảo tàng Đắk Lắk – Trang thông tin chính thức',
    url: 'https://daklakmuseum.vn/'
  },
  {
    title: 'Trưng bày thường xuyên tại Bảo tàng Đắk Lắk',
    url: 'https://daklakmuseum.vn/trung-bay/bai-viet/trung-bay-thuong-xuyen-tai-bao-tang-dak-lak'
  },
  {
    title: 'Cơ sở dữ liệu ngành Du lịch – Bảo tàng Đắk Lắk',
    url: 'https://csdl.vietnamtourism.gov.vn/dest/?item=1060'
  }
]  },
  
  {
    id: 2,
    name: 'Buôn Akŏ Dhông',
    category: 'Buôn làng truyền thống',
    architectureTitle: 'Kiến trúc nhà dài Êđê',
cultureTitle: 'Không gian văn hóa Êđê',
    position: [12.6915, 108.0555],

    description:
      'Buôn Akŏ Dhông, còn được gọi là buôn Cô Thôn, là một không gian văn hóa truyền thống của cộng đồng người Êđê tại Buôn Ma Thuột, tỉnh Đắk Lắk. Nơi đây nổi bật với những ngôi nhà dài, cảnh quan buôn làng và các giá trị văn hóa được gìn giữ qua nhiều thế hệ.',

    significance:
      'Buôn Akŏ Dhông có ý nghĩa trong việc bảo tồn kiến trúc nhà dài, văn hóa cồng chiêng, nghề thủ công và đời sống cộng đồng của người Êđê. Đây cũng là địa điểm phát triển du lịch cộng đồng gắn với việc gìn giữ bản sắc văn hóa địa phương.',

    address:
      'Buôn Akŏ Dhông, phường Buôn Ma Thuột, tỉnh Đắk Lắk.',

    language: 'Tiếng Việt – Êđê',

    media:
      'Tư liệu hình ảnh đang được bổ sung; video thuyết minh sẽ được hoàn thiện sau.',

    image: '/images/ako-dhong/buon-ako-dhong.jpg',
    imageTitle: 'Toàn cảnh buôn Akŏ Dhông',

    history: [
      {
        title: 'Quá trình hình thành',
        content:
          'Theo tư liệu giới thiệu du lịch của tỉnh Đắk Lắk, buôn được hình thành năm 1956, gắn với quá trình khai phá và lập nghiệp của Ama H’rin, còn được biết đến với tên gọi Y Diêm Niê. Một số tư liệu lịch sử ghi nhận các mốc khác nhau về quá trình phát triển của khu vực, vì vậy cần đối chiếu thêm khi nghiên cứu chuyên sâu.'
      },
      {
        title: 'Giá trị lịch sử',
        content:
          'Qua thời gian, buôn Akŏ Dhông trở thành một địa điểm tiêu biểu để tìm hiểu không gian cư trú và những giá trị văn hóa truyền thống của cộng đồng người Êđê tại Buôn Ma Thuột.'
      }
    ],

    architecture: [
      {
        title: 'Nhà dài truyền thống',
        content:
          'Nhà dài là nét kiến trúc tiêu biểu của người Êđê. Ngôi nhà thường được xây dựng theo chiều dài, sử dụng vật liệu truyền thống và có không gian sinh hoạt chung cho nhiều thành viên trong gia đình.'
      },
      {
        title: 'Cầu thang và hoa văn',
        content:
          'Một số nhà dài có cầu thang được chạm khắc hình tượng trăng khuyết và bầu sữa, gắn với quan niệm văn hóa và vai trò của người phụ nữ trong xã hội mẫu hệ Êđê.'
      },
      {
        title: 'Không gian sinh hoạt',
        content:
          'Nhà dài không chỉ là nơi cư trú mà còn là không gian sinh hoạt gia đình, tiếp đón khách và duy trì sự gắn kết giữa các thế hệ.'
      }
    ],

    culture: [
      {
        title: 'Văn hóa cồng chiêng',
        content:
          'Cồng chiêng gắn với các hoạt động cộng đồng, lễ hội và đời sống tinh thần của người Êđê. Việc truyền dạy cách diễn tấu góp phần duy trì giá trị di sản văn hóa.'
      },
      {
        title: 'Nghệ thuật kể khan',
        content:
          'Khan là hình thức kể chuyện truyền thống, góp phần lưu giữ ký ức cộng đồng, tri thức dân gian và những quan niệm về cuộc sống.'
      },
      {
        title: 'Văn hóa mẫu hệ',
        content:
          'Chế độ mẫu hệ thể hiện qua vai trò của người phụ nữ trong gia đình và quan hệ dòng họ, là một đặc điểm quan trọng trong tổ chức xã hội truyền thống Êđê.'
      }
    ],

    traditionalCrafts: [
      {
        title: 'Dệt thổ cẩm',
        content:
          'Nghề dệt thổ cẩm tạo nên những sản phẩm mang hoa văn và màu sắc đặc trưng, phản ánh thẩm mỹ và bản sắc văn hóa của người Êđê.'
      },
      {
        title: 'Nghề thủ công',
        content:
          'Các hoạt động chế tác nhạc cụ, vật dụng truyền thống và những sản phẩm thủ công góp phần duy trì kỹ năng được truyền qua nhiều thế hệ.'
      },
      {
        title: 'Rượu cần',
        content:
          'Rượu cần gắn với văn hóa ẩm thực và những dịp sinh hoạt cộng đồng của người Tây Nguyên.'
      }
    ],

    tourism: {
      title: 'Du lịch cộng đồng',
      content:
        'Ngày 03/03/2023, Buôn Akŏ Dhông được công bố là buôn du lịch cộng đồng. Mô hình này hướng đến phát huy giá trị văn hóa địa phương, tạo cơ hội để du khách tìm hiểu đời sống người Êđê và góp phần phát triển sinh kế cho cộng đồng.',
      experiences: [
        'Tìm hiểu kiến trúc nhà dài truyền thống.',
        'Khám phá không gian buôn làng.',
        'Tìm hiểu nghề dệt thổ cẩm và nghề thủ công.',
        'Tìm hiểu văn hóa cồng chiêng và đời sống cộng đồng.'
      ]
    },

    gallery: [
      {
        src: '/images/ako-dhong/nha-dai.jpg',
        title: 'Nhà dài truyền thống Êđê',
        category: 'Kiến trúc'
      },
      {
        src: '/images/ako-dhong/nha-dai-2.jpg',
        title: 'Không gian nhà dài',
        category: 'Kiến trúc'
      },
      {
        src: '/images/ako-dhong/det-tho-cam.jpg',
        title: 'Nghề dệt thổ cẩm',
        category: 'Nghề thủ công'
      }
    ],

video: '/videos/buon-ako-dhong-dak-lak.mp4',

sources: [
  {
    title: 'Phát triển du lịch cộng đồng buôn Akŏ Dhông gắn với bảo tồn bản sắc văn hóa',
    url: 'https://buonmathuot.daklak.gov.vn/phat-trien-du-lich-cong-dong-buon-ak-dhong-tpbuon-ma-thuot-gan-voi-bao-ton-ban-sac-van-hoa-4422.html'
  },
  {
    title: 'Gìn giữ không gian văn hóa, phát triển du lịch cộng đồng bền vững ở buôn Akŏ Dhông',
    url: 'https://buonmathuot.daklak.gov.vn/gin-giu-khong-gian-van-hoa-phat-trien-du-lich-cong-dong-ben-vung-o-buon-ako-dhong-phuong-buon-ma-thuot-13206.html'
  },
  {
    title: 'Khảo sát việc hỗ trợ phát triển du lịch cộng đồng tại buôn Akŏ Dhông',
    url: 'https://dbnd.daklak.gov.vn/khao-sat-viec-trien-khai-thuc-hien-ho-tro-phat-trien-du-lich-cong-dong-tai-buon-ak-dhong-thanh-pho-buon-ma-thuot-1434.html'
  }
]  }

]

const markerIcon = new L.Icon({
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})
const places = [
  ...basePlaces,
  ...culturalPlaces
]

// Tạo đường dẫn chỉ đường Google Maps.
const getDirectionsUrl = (place) => {
  const hasCoordinates =
    Array.isArray(place.position) &&
    place.position.length === 2 &&
    place.position.every(Number.isFinite)

  const destination = hasCoordinates
    ? `${place.position[0]},${place.position[1]}`
    : place.address &&
      !place.address.includes('đang được cập nhật')
      ? place.address
      : place.name

  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`
}
function CulturalMap() {
    const getDirectionsUrl = (place) => {
    const hasCoordinates =
      Array.isArray(place.position) &&
      place.position.length === 2 &&
      place.position.every(Number.isFinite)

    const destination = hasCoordinates
      ? `${place.position[0]},${place.position[1]}`
      : place.address &&
        !place.address.includes('đang được cập nhật')
        ? place.address
        : place.name

    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`
  }
  const [selectedPlace, setSelectedPlace] = useState(null)
  useEffect(() => {
  if (selectedPlace) {
    document.getElementById('place-detail')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}, [selectedPlace])
  const [selectedImage, setSelectedImage] = useState(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tất cả')

  const categories = [
    'Tất cả',
    ...new Set(places.map((place) => place.category))
  ]

  const filteredPlaces = places.filter((place) => {
    const keyword = searchTerm.trim().toLowerCase()

    const matchesSearch = [
      place.name,
      place.category,
      place.description,
      place.significance
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(keyword)

    const matchesCategory =
      selectedCategory === 'Tất cả' ||
      place.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
<section className="cultural-map-page" id="cultural-map">      <div className="map-heading">
        <span className="tag">KHÔNG GIAN DI SẢN</span>
        <h1>Bản đồ văn hóa Đắk Lắk</h1>
        <p>
          Khám phá những địa điểm văn hóa và giá trị di sản
          trên không gian bản đồ số.
        </p>
      </div>

      <div className="map-layout">
<aside className="map-sidebar">
  <h2>Khám phá di sản</h2>

  <p className="map-count">
    Tìm thấy {filteredPlaces.length} / {places.length} địa điểm
  </p>

  <input
    type="text"
    placeholder="Tìm tên địa điểm, văn hóa..."
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
    className="place-search"
  />

  <select
    value={selectedCategory}
    onChange={(event) => setSelectedCategory(event.target.value)}
    className="place-filter"
  >
    {categories.map((category) => (
      <option key={category} value={category}>
        {category}
      </option>
    ))}
  </select>
          <p className="map-count">
            {places.length} địa điểm trong dữ liệu mẫu
          </p>

          {filteredPlaces.map((place) => (
            <button
              key={place.id}
              className={`place-item ${
                selectedPlace?.id === place.id ? 'active' : ''
              }`}
onClick={() => {
  setSelectedPlace(place)
}}           >
              <span className="place-icon">🏛️</span>
              <span className="place-text">
                <strong>{place.name}</strong>
                <small>{place.category}</small>
              </span>
              <span>›</span>
            </button>
          ))}
        </aside>

        <div className="map-container">
          <MapContainer
            center={[12.6758, 108.0443]}
            zoom={13}
            scrollWheelZoom={true}
            style={{ height: '500px', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

{filteredPlaces
  .filter(
    (place) =>
      Array.isArray(place.position) &&
      place.position.length === 2 &&
      place.position.every(Number.isFinite)
  )
  .map((place) => (        
          <Marker
                key={place.id}
                position={place.position}
                icon={markerIcon}
              eventHandlers={{
  click: () => {
    setSelectedPlace(place)
  }
}}
              >
                <Popup>
                  <strong>{place.name}</strong>
                  <p>{place.description}</p>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>

      {selectedPlace && (
<div className="heritage-detail" id="place-detail">        
    <div className="detail-heading">
            <div>
              <span className="tag">HỒ SƠ DI SẢN</span>
              <h2>{selectedPlace.name}</h2>
              <span className="detail-category">
                {selectedPlace.category}
              </span>
            </div>

            <button
              className="close-detail"
              onClick={() => setSelectedPlace(null)}
              aria-label="Đóng thông tin"
            >
              ×
            </button>
                   </div>

          <a
            className="directions-button"
            href={getDirectionsUrl(selectedPlace)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Compass size={19} />
            Chỉ đường đến đây
          </a>

          <div className="detail-content">
        <div className="detail-image">
  <img
    src={selectedPlace.image}
    alt={selectedPlace.imageTitle}
  />
  <p>{selectedPlace.imageTitle}</p>
</div>

  {selectedPlace.history && (
    <div className="heritage-section">
      <h3>📜 Lịch sử hình thành</h3>
      {selectedPlace.history.map((item, index) => (
        <div key={index} className="heritage-info-item">
          <h4>{item.title}</h4>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  )}

  {selectedPlace.architecture && (
    <div className="heritage-section">
        <Building2 size={21} />
<h3>{selectedPlace.architectureTitle || 'Kiến trúc và không gian di sản'}</h3>      {selectedPlace.architecture.map((item, index) => (
        <div key={index} className="heritage-info-item">
          <h4>{item.title}</h4>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  )}

  {selectedPlace.culture && (
    <div className="heritage-section">
        <Users size={21} />

<h3>{selectedPlace.cultureTitle || 'Giá trị văn hóa truyền thống'}</h3>      {selectedPlace.culture.map((item, index) => (
        <div key={index} className="heritage-info-item">
          <h4>{item.title}</h4>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  )}

  {selectedPlace.traditionalCrafts && (
    <div className="heritage-section">
      <h3>🧵 Nghề truyền thống</h3>
      {selectedPlace.traditionalCrafts.map((item, index) => (
        <div key={index} className="heritage-info-item">
          <h4>{item.title}</h4>
          <p>{item.content}</p>
        </div>
      ))}
    </div>
  )}

  {selectedPlace.tourism && (
    <div className="heritage-section">
      <h3>🌿 Du lịch cộng đồng</h3>
      <h4>{selectedPlace.tourism.title}</h4>
      <p>{selectedPlace.tourism.content}</p>

      <ul>
        {selectedPlace.tourism.experiences.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )}

{selectedPlace.sources &&
  selectedPlace.sources.length > 0 && (
    <div className="heritage-section">
      <h3>📚 Nguồn tư liệu tham khảo</h3>

      <p>
        Các tài liệu được sử dụng để tìm hiểu và giới thiệu
        lịch sử, văn hóa, kiến trúc và giá trị di sản của địa điểm.
      </p>

      <ol className="source-list">
        {selectedPlace.sources.map((source, index) => (
          <li key={index}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {source.title}
              <span className="source-link-icon"> ↗</span>
            </a>
          </li>
        ))}
      </ol>

      <p className="source-note">
        Nguồn tham khảo phục vụ mục đích nghiên cứu,
        học tập và giới thiệu văn hóa địa phương.
      </p>
    </div>
  )}


            <div className="detail-information">
              <h3>Giới thiệu địa điểm</h3>
              <p>{selectedPlace.description}</p>

              <h3>Giá trị văn hóa</h3>
              <p>{selectedPlace.significance}</p>

              <div className="detail-facts">
  <div>
    <strong>Địa chỉ</strong>
    <p>{selectedPlace.address}</p>
  </div>

  <div>
    <strong>Ngôn ngữ thuyết minh</strong>
    <p>{selectedPlace.language}</p>
  </div>

  <div>
    <strong>Tư liệu đa phương tiện</strong>
    <p>{selectedPlace.media}</p>
  </div>
</div>

<div className="detail-gallery">
    <Camera size={21} />

  <h3>Thư viện hình ảnh</h3>
  <p>Khám phá hình ảnh về kiến trúc, hiện vật và không gian văn hóa.</p>

  <div className="gallery-grid">
{selectedPlace.gallery.map((image, index) => (      <div className="gallery-item" key={index}>
        <img
          src={image.src}
          alt={image.title}
          onClick={() => setSelectedImage(image)}
          style={{ cursor: 'zoom-in' }}
        />
        <div className="gallery-caption">
          <strong>{image.title}</strong>
          <span>{image.category}</span>
        </div>
      </div>
    ))}
  </div>
</div>


{selectedPlace.video && (
  <div className="heritage-video">
    <Video size={21} />

   <h3>
  {selectedPlace.id === 3
    ? 'Khám phá Buôn Đôn – Huyền thoại đại ngàn'
    : selectedPlace.id === 1
      ? 'Video thuyết minh Bảo tàng Đắk Lắk'
      : 'Video thuyết minh di sản'}
</h3>

    <p>
      {selectedPlace.id === 3
        ? 'Cùng khám phá cảnh quan dòng sông Sêrêpốk, văn hóa voi và những giá trị văn hóa cộng đồng đặc sắc của vùng đất Buôn Đôn.'
        : 'Khám phá lịch sử, kiến trúc và những giá trị văn hóa đặc sắc của địa điểm.'}
    </p>

    <div className="video-container">
      {selectedPlace.video.includes('youtube.com/embed/') ? (
        <iframe
          src={selectedPlace.video}
          title={`Video giới thiệu ${selectedPlace.name}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <video controls>
          <source src={selectedPlace.video} type="video/mp4" />
          Trình duyệt của bạn không hỗ trợ phát video.
        </video>
      )}
    </div>

    <span className="video-caption">
      {selectedPlace.name} – Khám phá và gìn giữ giá trị di sản văn hóa Đắk Lắk.
    </span>
  </div>
)}

{selectedImage && (
  <div
    className="image-modal"
    onClick={() => setSelectedImage(null)}
  >
    <button
      className="image-modal-close"
      onClick={() => setSelectedImage(null)}
    >
      ×
    </button>

    <img
      src={selectedImage.src}
      alt={selectedImage.title}
      onClick={(event) => event.stopPropagation()}
    />

    <p>{selectedImage.title}</p>
  </div>
)}

            
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
export default CulturalMap
