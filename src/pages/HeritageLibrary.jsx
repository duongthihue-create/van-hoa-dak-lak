
import { useState } from 'react'
import { Search, ArrowLeft } from 'lucide-react'
import '../styles/HeritageLibrary.css'


const heritageItems = [
  {
    id: 1,
    name: 'Nhà dài truyền thống Êđê',
    category: 'Kiến trúc',
    description:
      'Công trình kiến trúc dân gian tiêu biểu, phản ánh tổ chức gia đình mẫu hệ, đời sống sinh hoạt và quan niệm văn hóa của cộng đồng Êđê.',
    image: '/images/heritage/nha-dai.jpg',
    sections: [
      {
        title: '1. Nguồn gốc và quá trình hình thành',
        content: `Nhà dài là loại hình nhà ở truyền thống gắn bó với cộng đồng người Êđê ở Tây Nguyên. Đây không chỉ là nơi cư trú mà còn là không gian sinh hoạt chung của đại gia đình nhiều thế hệ.

Đặc điểm nhà dài phản ánh hình thức tổ chức gia đình mẫu hệ. Theo tập quán truyền thống, người phụ nữ giữ vai trò quan trọng trong gia đình và dòng họ. Khi gia đình có thêm thành viên, ngôi nhà có thể được nối dài để đáp ứng nhu cầu sinh hoạt.

Vì vậy, nhà dài còn được xem là biểu tượng của sự tiếp nối các thế hệ và mối liên kết gia đình.`,
      },
      {
        title: '2. Kiến trúc và vật liệu xây dựng',
        content: `Nhà dài truyền thống thường được dựng trên mặt đất hoặc theo kiểu nhà sàn, sử dụng các vật liệu tự nhiên như gỗ, tre, nứa, dây buộc và tranh lợp mái.

Ngôi nhà có dáng dài, kết cấu phù hợp với điều kiện khí hậu và môi trường sinh sống ở Tây Nguyên. Mái nhà thường có độ dốc, giúp thoát nước mưa; không gian bên trong được tổ chức để phục vụ nhiều hoạt động khác nhau của gia đình.

Chiều dài của ngôi nhà có thể thay đổi theo quy mô gia đình và tập quán của từng cộng đồng, không có một kích thước cố định áp dụng cho tất cả nhà dài.`,
      },
      {
        title: '3. Hai không gian chính: Gah và Ôk',
        content: `Gian Gah là phần phía trước, thường dành cho tiếp khách, hội họp, sinh hoạt chung và tổ chức một số nghi lễ truyền thống. Đây cũng là nơi có thể đặt những vật dụng văn hóa quan trọng như cồng chiêng, ché và ghế Kpan.

Gian Ôk là phần phía sau, gắn với không gian sinh hoạt riêng và nghỉ ngơi của các thành viên trong gia đình. Không gian này có thể được phân chia thành những khu vực nhỏ phù hợp với từng gia đình.

Cách phân chia Gah và Ôk cho thấy ngôi nhà vừa có không gian cộng đồng, vừa có không gian riêng tư.`,
      },
      {
        title: '4. Cầu thang và các chi tiết trang trí',
        content: `Cầu thang là bộ phận đáng chú ý trong kiến trúc nhà dài Êđê. Một số nhà truyền thống có cầu thang được chạm khắc hình trăng khuyết và bầu ngực phụ nữ.

Những hình tượng này thường được giải thích trong mối liên hệ với vai trò của người phụ nữ, chế độ mẫu hệ và quan niệm về sự sinh sôi, duy trì nòi giống.

Tuy nhiên, hình thức cầu thang và họa tiết trang trí có thể khác nhau giữa các gia đình, buôn làng và thời kỳ.`,
      },
      {
        title: '5. Nhà dài trong đời sống gia đình mẫu hệ',
        content: `Nhà dài là nơi nhiều thế hệ cùng sinh sống, chia sẻ công việc, chăm sóc con cháu và duy trì mối quan hệ giữa các thành viên trong dòng họ.

Trong truyền thống mẫu hệ Êđê, dòng họ được xác định theo phía mẹ. Người phụ nữ có vai trò quan trọng trong việc duy trì gia đình và truyền nối các giá trị văn hóa.

Không gian nhà dài vì thế phản ánh rõ nét quan hệ gia đình, vai trò của các thế hệ và tinh thần gắn kết cộng đồng.`,
      },
      {
        title: '6. Sinh hoạt văn hóa trong nhà dài',
        content: `Nhà dài từng là nơi diễn ra nhiều hoạt động văn hóa như tiếp khách, kể chuyện, hát kể sử thi, dệt vải, sinh hoạt gia đình và tổ chức một số nghi lễ.

Âm thanh cồng chiêng, tiếng kể khan và những câu chuyện về tổ tiên góp phần tạo nên đời sống tinh thần phong phú dưới mái nhà dài.

Các hoạt động này không chỉ phục vụ nhu cầu sinh hoạt mà còn là phương thức truyền dạy phong tục, tri thức và kinh nghiệm sống cho thế hệ trẻ.`,
      },
      {
        title: '7. Giá trị kiến trúc và văn hóa',
        content: `Nhà dài là minh chứng cho khả năng thích nghi với môi trường tự nhiên và trình độ sáng tạo kiến trúc dân gian của cộng đồng Êđê.

Di sản này chứa đựng nhiều giá trị:
- Giá trị kiến trúc: sử dụng vật liệu tự nhiên và tổ chức không gian phù hợp với sinh hoạt.
- Giá trị gia đình: phản ánh chế độ mẫu hệ và sự gắn bó giữa các thế hệ.
- Giá trị cộng đồng: tạo không gian gặp gỡ, giao lưu và tổ chức sinh hoạt chung.
- Giá trị giáo dục: giúp thế hệ trẻ hiểu về lịch sử, phong tục và bản sắc dân tộc.`,
      },
      {
        title: '8. Thực trạng và bảo tồn',
        content: `Trong đời sống hiện đại, nhiều gia đình đã chuyển sang xây dựng nhà ở theo kiểu mới. Vì vậy, số lượng nhà dài truyền thống và những kỹ thuật xây dựng cổ truyền cần được quan tâm gìn giữ.

Việc bảo tồn cần gắn với cộng đồng chủ thể: khuyến khích nghệ nhân truyền dạy kỹ thuật dựng nhà, ghi chép tri thức kiến trúc, duy trì sinh hoạt văn hóa và giới thiệu di sản trong giáo dục.

Bảo tồn nhà dài không chỉ là giữ lại một công trình kiến trúc mà còn là gìn giữ không gian văn hóa và những giá trị sống của cộng đồng.`,
      }
    ],
    location:
      'Nhà dài truyền thống gắn với các buôn làng Êđê tại Đắk Lắk. Có thể tìm hiểu thêm tại Bảo tàng Đắk Lắk và các không gian văn hóa cộng đồng.',
    sources: [
      {
        name: 'Báo Đắk Lắk – Nơi lưu giữ mạch nguồn văn hóa Êđê',
        url: 'https://baodaklak.vn/van-hoa-xa-hoi/202611/noi-luu-giu-mach-nguon-van-hoa-ede-d1a4d65/'
      },
      {
        name: 'Báo Đắk Lắk – Những nét đặc trưng trong văn hóa Êđê',
        url: 'https://baodaklak.vn/channel/9803/201507/nhung-net-dac-trung-trong-van-hoa-ede-2395961/'
      },
      {
        name: 'Kho dữ liệu Văn hóa số Quốc gia – Nhà dài Ê Đê',
        url: 'https://cdt.gov.vn/data/nha-dai-e-de'
      }
    ]
  },

  {
    id: 2,
    name: 'Không gian văn hóa cồng chiêng',
    category: 'Nghệ thuật',
    description:
      'Di sản âm nhạc và sinh hoạt cộng đồng đặc sắc của Tây Nguyên, gắn với nghi lễ, tín ngưỡng và đời sống tinh thần của nhiều dân tộc.',
    image: '/images/heritage/cong-chieng.jpg',
    sections: [
      {
        title: '1. Khái quát về cồng chiêng',
        content: `Cồng chiêng là tên gọi chung của các nhạc cụ thuộc họ nhạc cụ tự thân vang, thường được chế tác từ hợp kim đồng. Cồng thường có núm ở giữa, trong khi chiêng thường có mặt tương đối phẳng.

Tại Tây Nguyên, cồng chiêng không chỉ được sử dụng để tạo âm nhạc mà còn gắn với đời sống tinh thần, nghi lễ và quan niệm văn hóa của nhiều cộng đồng dân tộc.

Mỗi cộng đồng có những cách lựa chọn nhạc cụ, tổ chức dàn chiêng và diễn tấu riêng.`,
      },
      {
        title: '2. Không gian văn hóa cồng chiêng Tây Nguyên',
        content: `Không gian văn hóa cồng chiêng không chỉ bao gồm nhạc cụ mà còn bao gồm người thực hành, nghệ nhân, bài bản, môi trường diễn tấu, nghi lễ và các tập quán liên quan.

Di sản này hiện diện trong đời sống của nhiều cộng đồng dân tộc tại khu vực Tây Nguyên. Mỗi cộng đồng có những sắc thái âm nhạc và cách thực hành riêng.

Vì vậy, không nên xem cồng chiêng Tây Nguyên là một loại hình âm nhạc hoàn toàn đồng nhất.`,
      },
      {
        title: '3. Cấu tạo và đặc điểm âm thanh',
        content: `Cồng chiêng thường được đúc từ hợp kim đồng. Kích thước, độ dày, hình dáng và kỹ thuật chế tác ảnh hưởng đến âm sắc của từng chiếc.

Âm thanh được tạo ra khi người diễn tấu dùng dùi hoặc phương thức phù hợp tác động vào mặt nhạc cụ.

Trong một dàn chiêng, mỗi chiếc có thể đảm nhận một cao độ hoặc vai trò âm nhạc khác nhau. Khi phối hợp, chúng tạo nên những lớp âm thanh có nhịp điệu và sắc thái riêng.`,
      },
      {
        title: '4. Cồng chiêng trong văn hóa Êđê',
        content: `Người Êđê có những bộ chiêng và cách diễn tấu gắn với đời sống của cộng đồng. Tư liệu giáo dục địa phương đề cập đến các nhóm chiêng như Cing Knah và Cing Jhô.

Trong từng hoàn cảnh, việc sử dụng bộ chiêng, số lượng người tham gia và bài bản diễn tấu có thể khác nhau.

Cồng chiêng góp mặt trong những sinh hoạt văn hóa, nghi lễ và sự kiện quan trọng của cộng đồng. Đây cũng là một phương thức để các thế hệ cùng tham gia và trao truyền tri thức âm nhạc.`,
      },
      {
        title: '5. Cồng chiêng trong nghi lễ và sinh hoạt cộng đồng',
        content: `Âm thanh cồng chiêng có thể xuất hiện trong các dịp lễ hội, nghi lễ nông nghiệp, sinh hoạt cộng đồng và những sự kiện quan trọng của gia đình, buôn làng.

Trong mỗi bối cảnh, âm nhạc có vai trò và ý nghĩa riêng. Cồng chiêng có thể góp phần tạo không khí trang trọng, kết nối người tham gia và thể hiện bản sắc của cộng đồng.

Không nên tách tiếng cồng chiêng khỏi bối cảnh văn hóa đã hình thành và nuôi dưỡng nó.`,
      },
      {
        title: '6. Nghệ nhân và nghệ thuật diễn tấu',
        content: `Nghệ nhân cồng chiêng không chỉ biết sử dụng nhạc cụ mà còn am hiểu bài bản, nhịp điệu và bối cảnh văn hóa của từng cuộc diễn tấu.

Việc truyền dạy thường gắn với thực hành trực tiếp trong cộng đồng. Người trẻ học cách nhận biết nhạc cụ, nghe âm thanh, phối hợp nhịp điệu và hiểu ý nghĩa của từng hoạt động văn hóa.

Sự tham gia của nghệ nhân có vai trò quan trọng trong việc duy trì tính chân thực của di sản.`,
      },
      {
        title: '7. Giá trị di sản và sự ghi danh UNESCO',
        content: `Không gian văn hóa cồng chiêng Tây Nguyên được UNESCO công nhận là Kiệt tác di sản truyền khẩu và phi vật thể của nhân loại năm 2005, sau đó được ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại năm 2008.

Giá trị của di sản không chỉ nằm ở âm thanh độc đáo mà còn ở hệ thống tri thức, tập quán, tín ngưỡng và quan hệ cộng đồng được duy trì thông qua hoạt động diễn tấu.

Đây là niềm tự hào văn hóa của các cộng đồng chủ thể và của Việt Nam.`,
      },
      {
        title: '8. Thách thức và giải pháp bảo tồn',
        content: `Quá trình đô thị hóa, thay đổi môi trường sống và sự suy giảm người thực hành có thể ảnh hưởng đến việc duy trì văn hóa cồng chiêng.

Một số hướng bảo tồn cần được chú trọng:
- Tạo điều kiện để nghệ nhân truyền dạy cho thế hệ trẻ.
- Duy trì hoạt động diễn tấu trong cộng đồng.
- Ghi âm, ghi hình và tư liệu hóa bài bản truyền thống.
- Đưa kiến thức về cồng chiêng vào hoạt động giáo dục địa phương.
- Tôn trọng bối cảnh và quy tắc văn hóa khi tổ chức biểu diễn, giới thiệu di sản.`,
      }
    ],
    location:
      'Di sản gắn với nhiều cộng đồng dân tộc tại khu vực Tây Nguyên, trong đó có các buôn làng Êđê ở Đắk Lắk.',
    sources: [
      {
        name: 'UNESCO – Space of Gong Culture',
        url: 'https://ich.unesco.org/en/RL/space-of-gong-culture-00120'
      },
      {
        name: 'Tài liệu Giáo dục địa phương Đắk Lắk – Nhạc cụ truyền thống',
        url: 'https://c2nguyenkhuyen-eakar.daklak.edu.vn/wp-content/uploads/2025/09/T%C3%A0i-li%E1%BB%87u-GD%C4%90P-Dak-Lak-7.pdf'
      },
      {
        name: 'Báo Đắk Lắk – Giữ hồn cốt buôn làng bằng thanh âm truyền thống',
        url: 'https://www.baodaklak.vn/van-hoa-xa-hoi/202608/giu-hon-cot-buon-lang-bang-thanh-am-truyen-thong-6292ec3/'
      }
    ]
  },

  {
    id: 3,
    name: 'Sử thi Đam San',
    category: 'Văn học dân gian',
    description:
      'Tác phẩm sử thi tiêu biểu của người Êđê, phản ánh thế giới quan, khát vọng và những quan niệm văn hóa của cộng đồng.',
    image: '/images/heritage/dam-san.jpg',
    sections: [
      {
        title: '1. Sử thi Đam San là gì?',
        content: `Đam San, còn được viết là Dăm Săn trong một số tài liệu, là một tác phẩm sử thi tiêu biểu của người Êđê.

Tác phẩm thuộc thể loại văn học dân gian, được lưu truyền bằng hình thức hát kể. Nội dung xoay quanh nhân vật anh hùng Đam San và những sự kiện lớn trong đời sống cộng đồng.

Đây là một tác phẩm có vị trí quan trọng trong kho tàng sử thi Tây Nguyên.`,
      },
      {
        title: '2. Quá trình sưu tầm và lưu truyền',
        content: `Sử thi Đam San được biết đến rộng rãi thông qua quá trình sưu tầm, ghi chép và dịch thuật.

Các bản ghi chép và bản dịch đã giúp tác phẩm tiếp cận với đông đảo độc giả, đồng thời tạo điều kiện cho việc nghiên cứu ngôn ngữ, văn học và văn hóa Êđê.

Tuy nhiên, hình thức hát kể truyền thống vẫn có ý nghĩa đặc biệt bởi nó gắn với người kể, người nghe và không gian sinh hoạt cộng đồng.`,
      },
      {
        title: '3. Nhân vật và nội dung chính',
        content: `Nhân vật Đam San được xây dựng với hình tượng người anh hùng có sức mạnh, lòng can đảm và khát vọng tạo dựng danh tiếng.

Những sự kiện trong tác phẩm phản ánh các mối quan hệ gia đình, cộng đồng, danh dự, quyền lực và những biến động trong đời sống xã hội.

Thông qua hình tượng nhân vật, sử thi thể hiện những lý tưởng và khát vọng mà cộng đồng gửi gắm trong văn học dân gian.`,
      },
      {
        title: '4. Nghệ thuật kể khan',
        content: `Khan là hình thức hát kể sử thi trong truyền thống của người Êđê. Người kể sử thi có vai trò quan trọng trong việc duy trì và truyền tải tác phẩm.

Nghệ thuật kể khan sử dụng ngôn ngữ giàu hình ảnh, nhịp điệu và những cách diễn đạt mang tính truyền thống.

Buổi kể khan không đơn thuần là hoạt động giải trí mà còn là dịp cộng đồng cùng lắng nghe, ghi nhớ và tiếp nhận tri thức văn hóa.`,
      },
      {
        title: '5. Giá trị phản ánh đời sống',
        content: `Đam San chứa đựng nhiều thông tin và hình ảnh về đời sống lao động, quan hệ xã hội, phong tục, quan niệm thẩm mỹ và thế giới tinh thần của người Êđê trong bối cảnh lịch sử được phản ánh qua tác phẩm.

Tác phẩm giúp người đọc hình dung những khát vọng về cuộc sống thịnh vượng, hạnh phúc, danh dự và sự phát triển của cộng đồng.

Đây cũng là nguồn tư liệu quan trọng để nghiên cứu văn hóa dân gian.`,
      },
      {
        title: '6. Giá trị nghệ thuật và văn học',
        content: `Tác phẩm nổi bật với hình tượng nhân vật mang tầm vóc lớn, lối miêu tả giàu tính phóng đại, những hình ảnh so sánh và ngôn ngữ giàu nhịp điệu.

Các yếu tố nghệ thuật góp phần tạo nên không khí hùng tráng của sử thi và thể hiện cách nhìn thế giới của cộng đồng sáng tạo tác phẩm.

Đam San có giá trị trong nghiên cứu văn học dân gian, thi pháp sử thi và văn hóa Êđê.`,
      },
      {
        title: '7. Vai trò trong giáo dục và bảo tồn',
        content: `Sử thi Đam San giúp thế hệ trẻ tiếp cận văn học dân gian, tìm hiểu tiếng nói, phong tục và quan niệm văn hóa của người Êđê.

Việc bảo tồn cần chú trọng sưu tầm bản kể, lưu trữ bản ghi âm, ghi hình, bảo vệ tư liệu tiếng Êđê và khuyến khích người am hiểu truyền thống tham gia truyền dạy.

Khi giới thiệu tác phẩm, cần tôn trọng người kể và cộng đồng lưu truyền, đồng thời phân biệt rõ bản kể dân gian với bản dịch, bản biên soạn.`,
      }
    ],
    location:
      'Gắn với truyền thống văn học dân gian và nghệ thuật kể khan của cộng đồng Êđê ở Tây Nguyên.',
    sources: [
      {
        name: 'Đại học Khoa học Xã hội và Nhân văn – Đặc trưng văn hóa Êđê qua sử thi Dăm Săn',
        url: 'https://his.ussh.vnu.edu.vn/vi/news/nguyen-viet-hoang/gioi-thieu-sach-huyen-thoai-ve-mot-vung-dat-khong-gian-van-hoa-tay-nguyen-qua-su-thi-e-de-5680.html'
      },
      {
        name: 'Đại học Đà Lạt – Nghiên cứu sử thi Tây Nguyên',
        url: 'https://dlu.edu.vn/wp-content/uploads/2024/01/LUAN-AN-DAM-THI-THAM.pdf'
      },
      {
        name: 'Thư viện tập trung – Tổng tập văn học dân gian các dân tộc thiểu số Việt Nam, tập 9',
        url: 'https://www.emiclib.com/Item/ItemDetail/92791'
      }
    ]
  },

  {
    id: 4,
    name: 'Nhạc cụ truyền thống Êđê',
    category: 'Nghệ thuật',
    description:
      'Hệ thống nhạc cụ dân gian phong phú, được chế tác từ tre, nứa, gỗ, bầu khô và kim loại, gắn với nhiều hoạt động văn hóa của người Êđê.',
    image: '/images/heritage/nhac-cu-ede.jpg',
    sections: [
      {
        title: '1. Khái quát về nhạc cụ Êđê',
        content: `Nhạc cụ truyền thống là một bộ phận quan trọng trong đời sống văn hóa của người Êđê.

Mỗi loại nhạc cụ có cấu tạo, chất liệu, âm sắc và bối cảnh sử dụng riêng. Chúng có thể xuất hiện trong sinh hoạt gia đình, hoạt động cộng đồng, nghi lễ và những hình thức diễn xướng dân gian.

Kho tàng nhạc cụ Êđê thể hiện sự sáng tạo trong việc tận dụng vật liệu tự nhiên và khả năng cảm thụ âm nhạc của cộng đồng.`,
      },
      {
        title: '2. Nhạc cụ hơi: Đing Năm',
        content: `Đing Năm là nhạc cụ hơi đặc trưng, thường gồm sáu ống nứa có độ dài khác nhau được gắn với một quả bầu khô làm bộ phận chứa và dẫn hơi.

Các ống nứa tạo ra những cao độ khác nhau, phối hợp thành giai điệu đặc trưng. Người thổi phải có kỹ thuật điều khiển hơi và phối hợp các ngón tay.

Đing Năm có những quy tắc sử dụng gắn với phong tục của cộng đồng. Tư liệu về nhạc cụ này ghi nhận sự liên hệ với hát Ayray và một số bối cảnh nghi lễ, đặc biệt là tang lễ.`,
      },
      {
        title: '3. Nhạc cụ dây: Đàn Brố và Goong',
        content: `Đàn Brố là một nhạc cụ dây gẩy truyền thống của người Êđê. Cấu tạo của đàn có thể sử dụng ống tre và bộ phận cộng hưởng bằng bầu khô, tạo âm thanh mộc mạc.

Goong là tên gọi xuất hiện trong hệ thống nhạc cụ của một số cộng đồng Tây Nguyên. Cần phân biệt các biến thể nhạc cụ và cách gọi theo từng dân tộc, không mặc nhiên xem mọi loại đàn Goong đều có cấu tạo giống nhau.

Các nhạc cụ dây thường gắn với nhu cầu biểu đạt cảm xúc và sinh hoạt âm nhạc của người chơi.`,
      },
      {
        title: '4. Nhạc cụ hơi khác',
        content: `Bên cạnh Đing Năm, người Êđê còn có những nhạc cụ hơi như Đing Buốt, Đing Tăk Ta và Đing Tŭt.

Các nhạc cụ này có cấu tạo và âm sắc khác nhau. Một số được chế tác từ ống nứa, tre và có thể kết hợp nhiều ống để tạo ra âm thanh.

Chúng phản ánh sự đa dạng trong kỹ thuật chế tác và biểu đạt âm nhạc dân gian.`,
      },
      {
        title: '5. Nhạc cụ gõ và nhạc cụ tre nứa',
        content: `Nhạc cụ gõ có thể được chế tác từ tre hoặc các vật liệu khác nhau. Ching Kram là một ví dụ về nhạc cụ tre trong đời sống âm nhạc của người Êđê.

Bên cạnh đó, các nhạc cụ thuộc họ cồng chiêng cũng có vai trò riêng trong những hoạt động văn hóa của cộng đồng.

Mỗi loại nhạc cụ có cách tạo âm và cách sử dụng khác nhau, góp phần làm phong phú hệ thống âm nhạc truyền thống.`,
      },
      {
        title: '6. Chất liệu và kỹ thuật chế tác',
        content: `Người chế tác nhạc cụ cần lựa chọn vật liệu phù hợp với đặc tính âm thanh và mục đích sử dụng.

Tre, nứa, gỗ, bầu khô và kim loại là những chất liệu có thể xuất hiện trong các loại nhạc cụ truyền thống.

Kỹ thuật xử lý vật liệu, tạo lỗ âm, lắp ghép và điều chỉnh cấu tạo ảnh hưởng trực tiếp đến chất lượng âm thanh. Đây là tri thức cần được trao truyền từ những nghệ nhân có kinh nghiệm.`,
      },
      {
        title: '7. Nhạc cụ trong đời sống cộng đồng',
        content: `Nhạc cụ Êđê không chỉ tạo ra âm thanh mà còn gắn với những hoàn cảnh văn hóa cụ thể.

Một số loại được dùng để biểu đạt cảm xúc cá nhân, một số phục vụ hát kể hoặc sinh hoạt cộng đồng, trong khi những loại khác có quy tắc sử dụng riêng trong nghi lễ.

Việc tìm hiểu nhạc cụ vì vậy cần đi cùng với việc tìm hiểu người thực hành, phong tục và bối cảnh diễn tấu.`,
      },
      {
        title: '8. Nghệ nhân và bảo tồn nghề chế tác',
        content: `Nghệ nhân giữ vai trò quan trọng trong việc chế tác, sử dụng và truyền dạy nhạc cụ truyền thống.

Bên cạnh kỹ năng làm nhạc cụ, họ còn lưu giữ những tri thức về chất liệu, âm thanh, bài bản và phong tục liên quan.

Việc ghi hình quá trình chế tác, xây dựng tư liệu giới thiệu và tạo cơ hội cho thế hệ trẻ học hỏi là những hướng góp phần bảo tồn di sản.`,
      }
    ],
    location:
      'Gắn với các buôn làng Êđê và những không gian thực hành văn hóa truyền thống tại Đắk Lắk.',
    sources: [
      {
        name: 'Cổng thông tin tỉnh Đắk Lắk – Nhạc cụ truyền thống',
        url: 'https://daklak.gov.vn/-/nhac-cu-truyen-thong'
      },
      {
        name: 'Bảo tàng Đắk Lắk – Nghệ nhân Ama Loan, người chế tác nhạc cụ dân tộc Êđê',
        url: 'https://www.daklakmuseum.vn/tin-tuc-su-kien/bai-viet/nghe-nhan-ama-loan-nguoi-che-tac-nhac-cu-dan-toc-e-de'
      },
      {
        name: 'Báo Đắk Lắk – Độc đáo âm nhạc dân gian Êđê Drao',
        url: 'https://baodaklak.vn/channel/9803/202001/doc-dao-am-nhac-dan-gian-ede-drao-5666611/'
      }
    ]
  }
]


function HeritageLibrary() {
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('Tất cả')
  const [selectedHeritage, setSelectedHeritage] = useState(null)

  const categories = [
    'Tất cả',
    'Kiến trúc',
    'Nghệ thuật',
    'Văn học dân gian'
  ]

  const filteredItems = heritageItems.filter((item) => {
   const searchText = keyword.toLowerCase()

const searchableContent = [
  item.name,
  item.category,
  item.description,
  item.location,
  ...item.sections.map(section =>
    `${section.title} ${section.content}`
  )
].join(' ').toLowerCase()

const matchKeyword = searchableContent.includes(searchText)
    const matchCategory =
      category === 'Tất cả' || item.category === category

    return matchKeyword && matchCategory
  })

  return (
    <section className="heritage-library" id="heritage-library">
      <div className="library-heading">
        <span className="library-label">KHÔNG GIAN LƯU GIỮ DI SẢN</span>
        <h2>Kho di sản văn hóa Êđê</h2>
        <p>
          Khám phá những giá trị kiến trúc, nghệ thuật và văn học
          dân gian đặc sắc của cộng đồng người Êđê.
        </p>
      </div>

      {selectedHeritage ? (
        <div className="heritage-profile">
          <button
            className="profile-back"
            onClick={() => setSelectedHeritage(null)}
          >
            <ArrowLeft size={18} />
            Quay lại kho di sản
          </button>

          <img
  className="profile-image"
  src={selectedHeritage.image}
  alt={selectedHeritage.name}
/>

<span className="profile-category">
  {selectedHeritage.category}
</span>

<h2>{selectedHeritage.name}</h2>

<p className="profile-description">
  {selectedHeritage.description}
</p>

{selectedHeritage.sections.map((section, index) => (
  <div className="profile-section" key={index}>
    <h3>{section.title}</h3>
    <p>{section.content}</p>
  </div>
))}

<div className="profile-section">
  <h3>Không gian phân bố</h3>
  <p>{selectedHeritage.location}</p>
</div>

<div className="profile-section">
  <h3>Nguồn tư liệu tham khảo</h3>
  <ul className="heritage-sources">
    {selectedHeritage.sources.map((source, index) => (
      <li key={index}>
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {source.name}
        </a>
      </li>
    ))}
  </ul>
</div>
        </div>
      ) : (
        <>
          <div className="library-search">
            <Search size={20} />
            <input
              type="text"
              placeholder="Tìm kiếm di sản..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <div className="library-categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? 'active' : ''}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="heritage-grid">
            {filteredItems.map((item) => (
              <article
                className="heritage-card"
                key={item.id}
                onClick={() => setSelectedHeritage(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedHeritage(item)
                  }
                }}
              >
                <div className="heritage-card-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="heritage-card-content">
                  <span>{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <strong>Khám phá di sản →</strong>
                </div>
              </article>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="library-empty">
              Chưa tìm thấy di sản phù hợp.
            </p>
          )}
        </>
      )}
    </section>
  )
}

export default HeritageLibrary
