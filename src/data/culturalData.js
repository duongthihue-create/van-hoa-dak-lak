const culturalData = [
  {
    id: 1,
    name: 'Bảo tàng Đắk Lắk',
    category: 'Bảo tàng',
    aliases: ['bảo tàng dak lak', 'daklak museum'],
    keywords: ['bảo tàng', 'bảo tàng đắk lắk', 'hiện vật', 'trưng bày', 'lịch sử', 'văn hóa tây nguyên', 'dân tộc'],
    location: 'Bảo tàng Đắk Lắk nằm tại thành phố Buôn Ma Thuột, tỉnh Đắk Lắk. Khi đưa địa chỉ chi tiết hoặc chỉ đường lên website, cần đối chiếu lại thông tin hành chính và địa chỉ hiện hành.',
    history: 'Bảo tàng là nơi lưu giữ, nghiên cứu và giới thiệu tư liệu, hình ảnh, hiện vật liên quan đến lịch sử, văn hóa và đời sống của các cộng đồng dân tộc trên địa bàn Đắk Lắk. Nội dung lịch sử cụ thể của từng phòng trưng bày cần được lấy theo thuyết minh chính thức của bảo tàng.',
    architecture: 'Chưa bổ sung mô tả kiến trúc công trình vì cần nguồn chuyên biệt xác nhận về thiết kế, vật liệu và quá trình xây dựng. Không nên suy đoán kiến trúc chỉ từ hình ảnh bên ngoài.',
    culture: 'Không gian trưng bày giúp người xem tìm hiểu sự đa dạng văn hóa của các cộng đồng dân tộc ở Đắk Lắk thông qua hiện vật, hình ảnh, tư liệu và các hoạt động giới thiệu di sản.',
    customs: 'Các phong tục được giới thiệu tại bảo tàng cần được trình bày theo từng cộng đồng dân tộc và theo nội dung thuyết minh chính thức, tránh khái quát phong tục của một dân tộc thành phong tục chung của toàn tỉnh.',
    tourism: 'Có thể giới thiệu bảo tàng như một điểm tham quan học tập, nghiên cứu và tìm hiểu văn hóa địa phương. Trước khi hiển thị giờ mở cửa, giá vé hoặc dịch vụ, cần kiểm tra thông báo mới nhất của bảo tàng.',
    information: 'Bảo tàng Đắk Lắk là địa điểm tìm hiểu lịch sử, văn hóa và đời sống của các cộng đồng dân tộc trên địa bàn tỉnh. Không gian trưng bày sử dụng tư liệu, hình ảnh và hiện vật để giới thiệu những giá trị lịch sử, văn hóa của vùng đất Đắk Lắk.',
    sources: [
      { title: 'Bảo tàng Đắk Lắk – Trang thông tin chính thức', url: 'https://daklakmuseum.vn/' }
    ]
  },
  {
    id: 2,
    name: 'Buôn Akŏ Dhông',
    category: 'Buôn làng văn hóa',
    aliases: ['ako dhong', 'akŏ dhông', 'buôn cô thôn', 'co thon'],
    keywords: ['akŏ dhông', 'ako dhong', 'cô thôn', 'buôn cô thôn', 'buôn làng', 'nhà dài', 'du lịch cộng đồng', 'người êđê', 'cồng chiêng', 'nghề truyền thống'],
    location: 'Buôn Akŏ Dhông nằm trong không gian đô thị Buôn Ma Thuột, tỉnh Đắk Lắk. Đây là một buôn làng của người Êđê thường được biết đến với tên gọi buôn Cô Thôn.',
    history: 'Buôn Akŏ Dhông là không gian cư trú lâu đời của cộng đồng người Êđê. Ngày 03/03/2023, địa phương tổ chức công bố buôn là điểm du lịch cộng đồng. Thông tin công bố năm 2023 ghi nhận buôn có 32 ngôi nhà dài truyền thống cùng các bộ cồng chiêng, nhạc cụ, nghệ nhân và đội văn nghệ.',
    architecture: 'Nhà dài truyền thống là dấu ấn nổi bật của buôn. Kiến trúc nhà dài gắn với gia đình mẫu hệ và không gian sinh hoạt chung của nhiều thành viên. Buôn Akŏ Dhông được các nguồn địa phương giới thiệu là nơi còn gìn giữ nhiều nhà dài truyền thống.',
    culture: 'Bản sắc văn hóa Êđê tại buôn thể hiện qua nhà dài, cồng chiêng, nhạc cụ, nghề thủ công và sinh hoạt cộng đồng. Các giá trị này được cộng đồng gìn giữ và giới thiệu trong hoạt động du lịch.',
    customs: 'Khi tìm hiểu phong tục tại buôn, cần phân biệt phong tục đang được cộng đồng thực hành với hoạt động trình diễn phục vụ khách tham quan. Nên tôn trọng hướng dẫn của người dân và nghệ nhân địa phương.',
    tourism: 'Buôn được công bố là điểm du lịch cộng đồng vào tháng 3/2023. Du khách có thể tìm hiểu nhà dài, cảnh quan buôn làng, nghề truyền thống và các hoạt động văn hóa do cộng đồng tổ chức. Hoạt động tham quan cần gắn với sự tôn trọng không gian sống và quyền chủ động của cư dân.',
    information: 'Buôn Akŏ Dhông, thường được biết đến với tên gọi buôn Cô Thôn, là một không gian văn hóa cộng đồng người Êđê tại Buôn Ma Thuột. Nơi đây nổi bật với nhà dài truyền thống, cồng chiêng, nhạc cụ và các nghề thủ công được cộng đồng gìn giữ. Buôn được công bố là điểm du lịch cộng đồng vào năm 2023.',
    sources: [
      { title: 'Cổng thông tin tỉnh Đắk Lắk – Công bố Buôn du lịch cộng đồng Akŏ Dhông', url: 'https://daklak.gov.vn/vi/tin-tuc-su-kien/-/asset_publisher/bDngMUmMrWIw/content/cong-bo-buon-du-lich-cong-ong-ako-dhong/pop_up' },
      { title: 'Sở Văn hóa, Thể thao và Du lịch Đắk Lắk – Lời giải phát huy vốn văn hóa truyền thống của “buôn trong phố”', url: 'https://vhttdl.daklak.gov.vn/Articles/Detail/10208' },
      { title: 'UBND thành phố Buôn Ma Thuột – Phát triển du lịch cộng đồng buôn Akŏ Dhông gắn với bảo tồn bản sắc văn hóa', url: 'https://buonmathuot.daklak.gov.vn/phat-trien-du-lich-cong-dong-buon-ak-dhong-tpbuon-ma-thuot-gan-voi-bao-ton-ban-sac-van-hoa-4422.html' }
    ]
  },
  {
    id: 3,
    name: 'Nhà dài truyền thống Êđê',
    category: 'Kiến trúc truyền thống',
    aliases: ['nhà dài êđê', 'nha dai ede', 'nhà sàn êđê', 'nhà dài người êđê'],
    keywords: ['nhà dài', 'kiến trúc êđê', 'nhà sàn', 'cầu thang nhà dài', 'nhà truyền thống', 'kiến trúc', 'mẫu hệ', 'gian gah', 'kpan'],
    location: 'Nhà dài truyền thống phân bố trong các buôn làng của người Êđê ở Đắk Lắk. Một mẫu nhà được Bảo tàng Dân tộc học Việt Nam giới thiệu có nguồn gốc từ buôn Ky, thành phố Buôn Ma Thuột.',
    history: 'Nhà dài gắn với hình thức cư trú của đại gia đình mẫu hệ trong xã hội Êđê truyền thống. Theo Bảo tàng Dân tộc học Việt Nam, nhà mẫu được giới thiệu tại bảo tàng vốn là nhà của gia đình bà H’Đách Êban, dựng năm 1967 ở buôn Ky.',
    architecture: 'Nhà dài được phát triển theo trục chiều dài, có sàn nâng cao và các không gian sinh hoạt chung, tiếp khách, bếp và buồng riêng. Mẫu nhà Êđê tại Bảo tàng Dân tộc học Việt Nam dài 42,5 m, rộng 6 m, sàn cao 1,1 m; đây là số đo của mẫu nhà cụ thể, không phải kích thước cố định của mọi nhà dài. Nhà mẫu giữ hướng bắc–nam theo tập quán được bảo tàng giới thiệu.',
    culture: 'Nhà dài không chỉ là nơi ở mà còn phản ánh tổ chức gia đình mẫu hệ, quan hệ thân tộc và đời sống cộng đồng. Không gian nhà có thể gắn với việc tiếp khách, tổ chức nghi lễ và sinh hoạt văn hóa.',
    customs: 'Một số vị trí trong nhà có chức năng và quy tắc sử dụng riêng. Khi tham quan nhà dài đang có người sinh sống, cần hỏi ý kiến chủ nhà trước khi chụp ảnh hoặc bước vào không gian riêng.',
    tourism: 'Có thể tìm hiểu nhà dài tại các buôn làng còn bảo tồn kiến trúc truyền thống và tại không gian trưng bày của Bảo tàng Dân tộc học Việt Nam. Khi giới thiệu một ngôi nhà cụ thể, cần ghi rõ đó là nhà nguyên gốc, nhà phục dựng hay mô hình trưng bày.',
    information: 'Nhà dài là kiểu kiến trúc truyền thống tiêu biểu của người Êđê, gắn với gia đình mẫu hệ và đời sống cộng đồng. Công trình thường có không gian sinh hoạt chung, khu vực tiếp khách, bếp và các buồng riêng. Kích thước, vật liệu và cách bố trí có thể khác nhau tùy từng ngôi nhà và thời kỳ.',
    sources: [
      { title: 'Bảo tàng Dân tộc học Việt Nam – Nhà người Ê-đê', url: 'https://www.vme.org.vn/vi/c/category-282/nha-nguoi-e-de-p1.html' }
    ]
  },
  {
    id: 4,
    name: 'Văn hóa người Êđê',
    category: 'Văn hóa dân tộc',
    aliases: ['dân tộc êđê', 'người ê đê', 'văn hóa ede', 'bản sắc êđê'],
    keywords: ['người êđê', 'ê đê', 'văn hóa êđê', 'dân tộc êđê', 'bản sắc êđê', 'phong tục êđê', 'tập quán êđê', 'mẫu hệ', 'nhà dài', 'khan', 'cồng chiêng'],
    location: 'Người Êđê sinh sống tại nhiều địa bàn ở Tây Nguyên, trong đó Đắk Lắk là một địa bàn cư trú và bảo tồn nhiều giá trị văn hóa Êđê.',
    history: 'Lịch sử và đời sống người Êđê được phản ánh qua ngôn ngữ, truyền thuyết, sử thi, luật tục, quan hệ dòng họ và các hình thức sinh hoạt cộng đồng. Từng nội dung lịch sử cụ thể cần được dẫn từ tư liệu dân tộc học hoặc cơ quan chuyên môn.',
    architecture: 'Nhà dài là một biểu tượng kiến trúc nổi bật, gắn với đại gia đình mẫu hệ. Không gian nhà dài phản ánh cách tổ chức gia đình, tiếp khách và sinh hoạt cộng đồng.',
    culture: 'Một số giá trị văn hóa tiêu biểu gồm sử thi Khan, cồng chiêng, nghề dệt thổ cẩm, nhà dài, tri thức dân gian và các nghi lễ cộng đồng. Không nên coi tất cả các thực hành này là giống nhau ở mọi buôn hoặc mọi nhóm địa phương.',
    customs: 'Trong xã hội Êđê truyền thống, quan hệ dòng họ được xác định theo dòng mẹ và phụ nữ giữ vai trò quan trọng trong gia đình. Phong tục cưới hỏi, tang ma, nghi lễ và luật tục có thể thay đổi theo cộng đồng và bối cảnh hiện nay.',
    tourism: 'Có thể tìm hiểu văn hóa Êđê qua bảo tàng, nhà dài, buôn du lịch cộng đồng, hoạt động trình diễn và trao đổi với nghệ nhân. Việc giới thiệu cần có sự tham gia và xác nhận của cộng đồng chủ thể.',
    information: 'Người Êđê là một cộng đồng dân tộc có truyền thống văn hóa đặc sắc tại Đắk Lắk. Bản sắc văn hóa thể hiện qua kiến trúc nhà dài, chế độ mẫu hệ, nghệ thuật kể Khan, cồng chiêng, nghề dệt thổ cẩm và các phong tục trong đời sống cộng đồng.',
    sources: [
      { title: 'Bảo tàng Dân tộc học Việt Nam – Nhà người Ê-đê', url: 'https://www.vme.org.vn/vi/c/category-282/nha-nguoi-e-de-p1.html' },
      { title: 'Cục Di sản văn hóa – Khan (Sử thi) của người Ê Đê ở Đắk Lắk', url: 'https://dsvh.gov.vn/khan-su-thi-cua-nguoi-e-de-o-dak-lak-1168' }
    ]
  },
  {
    id: 5,
    name: 'Văn hóa cồng chiêng',
    category: 'Di sản văn hóa phi vật thể',
    aliases: ['không gian văn hóa cồng chiêng tây nguyên', 'cồng chiêng tây nguyên', 'gong culture'],
    keywords: ['cồng chiêng', 'chiêng', 'âm nhạc', 'nhạc cụ', 'không gian văn hóa cồng chiêng', 'unesco', 'di sản phi vật thể', 'lễ hội'],
    location: 'Không gian văn hóa cồng chiêng trải rộng ở khu vực Tây Nguyên, gắn với nhiều cộng đồng dân tộc và không chỉ giới hạn trong một buôn làng hay một tỉnh.',
    history: 'Không gian văn hóa cồng chiêng Tây Nguyên được UNESCO công bố là Kiệt tác Di sản truyền khẩu và phi vật thể của nhân loại năm 2005, sau đó được ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại năm 2008.',
    architecture: 'Đây là di sản thực hành văn hóa, không phải một công trình kiến trúc đơn lẻ. Không gian trình diễn có thể gắn với nhà dài, nhà rông, sân cộng đồng, lễ hội và các nghi lễ tùy từng dân tộc.',
    culture: 'Cồng chiêng là nhạc cụ và phương tiện biểu đạt văn hóa quan trọng. UNESCO mô tả tiếng cồng chiêng gắn với đời sống thường nhật, chu kỳ mùa vụ và thế giới tín ngưỡng của các cộng đồng ở Tây Nguyên.',
    customs: 'Cách sử dụng, số lượng chiêng, bài bản và ý nghĩa nghi lễ khác nhau giữa các cộng đồng. Cần tránh mô tả một tập quán riêng như quy tắc chung cho toàn bộ các dân tộc Tây Nguyên.',
    tourism: 'Du khách có thể tìm hiểu cồng chiêng thông qua chương trình giao lưu văn hóa hoặc lễ hội do cộng đồng tổ chức. Nên tôn trọng không gian thiêng và hướng dẫn của nghệ nhân, chủ lễ.',
    information: 'Cồng chiêng giữ vai trò quan trọng trong đời sống tinh thần của nhiều cộng đồng dân tộc Tây Nguyên. Không gian văn hóa cồng chiêng Tây Nguyên được UNESCO công bố là Kiệt tác di sản truyền khẩu và phi vật thể của nhân loại năm 2005, sau đó được ghi danh vào Danh sách Di sản văn hóa phi vật thể đại diện của nhân loại năm 2008.',
    sources: [
      { title: 'UNESCO – Space of gong culture', url: 'https://ich.unesco.org/en/RL/space-of-gong-culture-00120' }
    ]
  },  {
    id: 6,
    name: 'Nghệ thuật kể Khan',
    category: 'Di sản văn hóa phi vật thể',
    aliases: ['khan êđê', 'sử thi êđê', 'hát kể sử thi', 'pô khan'],
    keywords: ['khan', 'kể khan', 'sử thi', 'sử thi êđê', 'kể chuyện', 'văn học dân gian', 'nghệ nhân', 'pô khan', 'klei duê', 'dam san'],
    location: 'Khan là hình thức sử thi của người Êđê, được lưu truyền trong cộng đồng người Êđê ở Đắk Lắk.',
    history: 'Theo Cục Di sản văn hóa, Khan phản ánh những biến động lịch sử, đời sống xã hội, quan niệm về vũ trụ và ký ức cộng đồng người Êđê. Khan của người Êđê ở Đắk Lắk được đưa vào Danh mục Di sản văn hóa phi vật thể quốc gia năm 2014.',
    architecture: 'Khan không phải công trình kiến trúc. Không gian diễn xướng truyền thống có thể là gian khách (gian Gah) của nhà dài, khu vực nhà mồ trong lễ bỏ mả hoặc chòi rẫy, tùy hoàn cảnh sinh hoạt được tư liệu ghi nhận.',
    culture: 'Người diễn xướng sử thi được gọi là pô khan. Nghệ thuật kể kết hợp lời nói vần, làn điệu dân ca, nhịp điệu, giọng kể, cử chỉ và nét mặt. Tác phẩm có thể rất dài và được truyền miệng qua nhiều thế hệ.',
    customs: 'Tư liệu của Cục Di sản văn hóa ghi nhận Khan thường được kể vào buổi tối, trong mùa lễ hội hoặc khi nông nhàn; người nghe quây quần lắng nghe. Các bối cảnh kể cụ thể có thể khác nhau giữa các cộng đồng.',
    tourism: 'Có thể giới thiệu Khan thông qua tư liệu ghi âm, ghi hình, hoạt động trình diễn và giao lưu với nghệ nhân. Cần ghi rõ bản kể, người kể và cộng đồng lưu truyền nếu có thông tin.',
    information: 'Khan là hình thức diễn xướng sử thi truyền thống của người Êđê. Qua lời kể của nghệ nhân, các câu chuyện phản ánh anh hùng, cộng đồng, phong tục và quan niệm sống. Di sản góp phần lưu giữ ký ức, tri thức dân gian và thế giới quan của người Êđê.',
    sources: [
      { title: 'Cục Di sản văn hóa – Khan (Sử thi) của người Ê Đê ở Đắk Lắk', url: 'https://dsvh.gov.vn/khan-su-thi-cua-nguoi-e-de-o-dak-lak-1168' },
      { title: 'Cục Di sản văn hóa – Danh mục Di sản văn hóa phi vật thể quốc gia', url: 'https://dsvh.gov.vn/danh-muc-di-san-van-hoa-phi-vat-the-quoc-gia-1789' }
    ]
  },
  {
    id: 7,
    name: 'Nghề dệt thổ cẩm Êđê',
    category: 'Nghề thủ công truyền thống',
    aliases: ['dệt thổ cẩm', 'thổ cẩm êđê', 'nghề dệt êđê', 'khung cửi êđê'],
    keywords: ['dệt thổ cẩm', 'thổ cẩm', 'nghề dệt', 'hoa văn', 'khung dệt', 'dệt êđê', 'nghề thủ công', 'sợi', 'váy', 'áo'],
    location: 'Nghề dệt thổ cẩm được thực hành trong các cộng đồng Êđê ở Đắk Lắk. Buôn Tơng Jǔ, khu vực Ea Kao, là một địa điểm được giới thiệu gắn với Hợp tác xã Dệt thổ cẩm Tơng Bông.',
    history: 'Kỹ thuật dệt và tri thức về hoa văn được trao truyền qua nhiều thế hệ. Một số nghệ nhân tiếp tục duy trì nghề trong gia đình và cộng đồng, góp phần bảo tồn nghề thủ công truyền thống.',
    architecture: 'Không phải di sản kiến trúc. Không gian thực hành nghề thường gắn với khung dệt và nơi sinh hoạt, lao động của người thợ. Không tự gán một kiểu nhà hoặc bố trí không gian cố định cho mọi hộ dệt.',
    culture: 'Thổ cẩm vừa phục vụ nhu cầu trang phục và sinh hoạt, vừa thể hiện thẩm mỹ, kỹ thuật và bản sắc văn hóa. Hoa văn, màu sắc và cách phối hợp họa tiết có thể mang đặc điểm riêng của từng cộng đồng và người dệt.',
    customs: 'Nghề dệt thường được trao truyền qua thực hành và hướng dẫn trực tiếp. Khi giới thiệu ý nghĩa của một hoa văn cụ thể, cần có xác nhận của nghệ nhân hoặc tư liệu chuyên môn, không tự suy diễn ý nghĩa biểu tượng.',
    tourism: 'Du khách có thể tìm hiểu sản phẩm, gặp gỡ nghệ nhân và trải nghiệm một số công đoạn dệt khi cơ sở hoặc cộng đồng tổ chức. Tại Buôn Tơng Jǔ có Hợp tác xã Dệt thổ cẩm Tơng Bông được địa phương giới thiệu.',
    information: 'Dệt thổ cẩm là nghề thủ công truyền thống của người Êđê. Người thợ sử dụng khung dệt và kỹ thuật được trao truyền qua nhiều thế hệ để tạo ra trang phục và sản phẩm thủ công. Nghề dệt góp phần lưu giữ tri thức, kỹ thuật và bản sắc văn hóa cộng đồng.',
    sources: [
      { title: 'UBND phường Ea Kao – Buôn Tơng Jǔ: Thổ cẩm và ẩm thực Êđê trong không gian số', url: 'https://eakao.daklak.gov.vn/buon-tong-ju-ea-kao-xin-chao-khi-tho-cam-am-thuc-e-de-buoc-vao-khong-gian-so-12096.html' },
      { title: 'UBND huyện M’Drắk – Giữ niềm đam mê với nghề dệt thổ cẩm', url: 'https://mdrak.daklak.gov.vn/giu-niem-dam-me-voi-nghe-det-tho-cam-4906.html' }
    ]
  },
  {
    id: 8,
    name: 'Văn hóa mẫu hệ',
    category: 'Tổ chức xã hội và tập quán',
    aliases: ['mẫu hệ êđê', 'chế độ mẫu hệ', 'mẫu quyền'],
    keywords: ['mẫu hệ', 'mẫu quyền', 'vai trò phụ nữ', 'dòng họ', 'gia đình êđê', 'mẫu hệ êđê', 'dòng mẹ', 'nhà dài'],
    location: 'Mẫu hệ là đặc điểm tổ chức xã hội truyền thống được ghi nhận trong cộng đồng người Êđê ở Tây Nguyên, trong đó có Đắk Lắk.',
    history: 'Trong xã hội Êđê truyền thống, quan hệ dòng họ được xác định theo dòng mẹ. Tư liệu về sử thi Khan của Cục Di sản văn hóa cũng phản ánh quyền lực gia đình mẫu hệ và vai trò của phụ nữ trong quản lý, bảo vệ hạnh phúc gia đình.',
    architecture: 'Nhà dài gắn với mô hình đại gia đình mẫu hệ. Không gian cư trú chung phản ánh quan hệ thân tộc và sự tiếp nối của các thế hệ trong gia đình.',
    culture: 'Mẫu hệ là một đặc điểm về tổ chức thân tộc và gia đình, không đồng nghĩa với việc phụ nữ nắm mọi quyền quyết định trong tất cả lĩnh vực. Cần trình bày trong bối cảnh lịch sử và thực tế xã hội cụ thể.',
    customs: 'Một số phong tục gia đình và hôn nhân truyền thống gắn với dòng mẹ. Chi tiết về cưới hỏi, thừa kế hoặc vai trò từng thành viên cần được đối chiếu với tư liệu dân tộc học và cộng đồng địa phương.',
    tourism: 'Có thể giới thiệu chủ đề mẫu hệ thông qua nhà dài, câu chuyện gia đình, tư liệu bảo tàng và trao đổi với người am hiểu văn hóa Êđê. Tránh biến phong tục thành định kiến về vai trò giới trong xã hội hiện nay.',
    information: 'Chế độ mẫu hệ là một đặc điểm quan trọng trong tổ chức xã hội truyền thống của người Êđê. Dòng họ được xác định theo dòng mẹ; phụ nữ giữ vị trí quan trọng trong gia đình. Đặc điểm này được phản ánh trong tổ chức gia đình, quan hệ thân tộc và kiến trúc nhà dài.',
    sources: [
      { title: 'Bảo tàng Dân tộc học Việt Nam – Nhà người Ê-đê', url: 'https://www.vme.org.vn/vi/c/category-282/nha-nguoi-e-de-p1.html' },
      { title: 'Cục Di sản văn hóa – Khan (Sử thi) của người Ê Đê ở Đắk Lắk', url: 'https://dsvh.gov.vn/khan-su-thi-cua-nguoi-e-de-o-dak-lak-1168' }
    ]
  },
  {
    id: 9,
    name: 'Văn hóa rượu cần',
    category: 'Văn hóa ẩm thực và sinh hoạt cộng đồng',
    aliases: ['rượu cần tây nguyên', 'ché rượu cần', 'ruou can'],
    keywords: ['rượu cần', 'ché', 'ẩm thực', 'ẩm thực tây nguyên', 'sinh hoạt cộng đồng', 'văn hóa ẩm thực', 'nghi lễ'],
    location: 'Rượu cần xuất hiện trong sinh hoạt văn hóa của nhiều cộng đồng ở Tây Nguyên, trong đó có một số cộng đồng tại Đắk Lắk.',
    history: 'Chưa có tư liệu lịch sử chuyên biệt đủ để xác định niên đại hoặc nguồn gốc duy nhất của rượu cần tại Đắk Lắk. Không nên gán một mốc ra đời cụ thể khi chưa có nguồn xác thực.',
    architecture: 'Không phải di sản kiến trúc. Ché rượu cần thường được đặt trong không gian sinh hoạt hoặc nghi lễ cộng đồng tùy phong tục địa phương.',
    culture: 'Rượu cần có thể gắn với sự tiếp đãi khách, giao lưu và một số dịp sinh hoạt cộng đồng. Cách chế biến, nguyên liệu và ý nghĩa văn hóa có thể khác nhau giữa các dân tộc và địa phương.',
    customs: 'Nghi thức mời và sử dụng rượu cần cần được mô tả theo đúng cộng đồng cụ thể. Không nên khái quát một nghi thức thành phong tục chung của toàn Tây Nguyên.',
    tourism: 'Nếu giới thiệu trong hoạt động du lịch, nên tập trung vào giá trị văn hóa, nghề làm ché, câu chuyện cộng đồng và quy tắc ứng xử tại địa phương; không cổ vũ việc sử dụng đồ uống có cồn.',
    information: 'Rượu cần là một nét văn hóa ẩm thực gắn với đời sống cộng đồng của một số dân tộc Tây Nguyên. Trong một số dịp lễ hội và sinh hoạt truyền thống, ché rượu cần có thể mang ý nghĩa giao lưu, gắn kết và hiếu khách. Phong tục cụ thể khác nhau giữa các cộng đồng.',
    sources: [
      { title: 'Cục Di sản văn hóa – Khan (Sử thi) của người Ê Đê ở Đắk Lắk (tư liệu có nhắc đến ché rượu trong không gian diễn xướng)', url: 'https://dsvh.gov.vn/khan-su-thi-cua-nguoi-e-de-o-dak-lak-1168' }
    ]
  },
  {
    id: 10,
    name: 'Buôn Đôn',
    category: 'Buôn làng văn hóa và du lịch',
    aliases: ['bản đôn', 'buon don', 'sông sêrêpốk', 'văn hóa voi'],
    keywords: ['buôn đôn', 'bản đôn', 'sêrêpốk', 'sông sêrêpốk', 'văn hóa voi', 'voi tây nguyên', 'du lịch buôn đôn', 'nhà cổ buôn đôn', 'cầu treo', 'm’nông', 'êđê'],
    location: 'Buôn Đôn nằm ở khu vực phía Tây tỉnh Đắk Lắk, gắn với dòng sông Sêrêpốk và các cộng đồng cư dân địa phương.',
    history: 'Buôn Đôn được biết đến với lịch sử giao lưu văn hóa của nhiều cộng đồng, trong đó có Êđê, M’nông và các nhóm cư dân khác. Nghề săn bắt, thuần dưỡng voi từng là một hoạt động nổi tiếng trong lịch sử địa phương; hiện nay nội dung giới thiệu cần đặt trọng tâm vào bảo tồn voi và chuyển đổi du lịch thân thiện.',
    architecture: 'Không gian văn hóa địa phương có nhà ở truyền thống, nhà cổ và các công trình gắn với lịch sử cư trú. Khi giới thiệu một ngôi nhà cụ thể, cần kiểm tra tên gọi, niên đại và tình trạng bảo tồn riêng của công trình.',
    culture: 'Buôn Đôn gắn với văn hóa của nhiều cộng đồng dân tộc, văn hóa voi, cồng chiêng và đời sống ven sông Sêrêpốk. Không nên quy toàn bộ bản sắc Buôn Đôn cho riêng một dân tộc.',
    customs: 'Các phong tục và sinh hoạt cộng đồng cần được giới thiệu theo đúng nhóm cư dân và tư liệu địa phương. Nội dung về voi cần tôn trọng phúc lợi động vật và chủ trương bảo tồn.',
    tourism: 'Có thể tìm hiểu văn hóa địa phương, cảnh quan sông Sêrêpốk, cầu treo và các hoạt động quan sát voi theo mô hình thân thiện. Tỉnh đã triển khai chuyển đổi khỏi du lịch cưỡi voi; website không nên quảng bá cưỡi voi hoặc hoạt động gây ảnh hưởng đến phúc lợi voi.',
    information: 'Buôn Đôn là địa danh gắn với lịch sử giao lưu văn hóa của nhiều cộng đồng dân tộc tại khu vực phía Tây Đắk Lắk. Nơi đây nổi bật với không gian văn hóa ven sông Sêrêpốk, văn hóa voi trong lịch sử và các giá trị văn hóa cộng đồng. Nội dung du lịch hiện nay cần nhấn mạnh bảo tồn voi và mô hình du lịch thân thiện.',
    sources: [
      { title: 'Sở Văn hóa, Thể thao và Du lịch Đắk Lắk – Khúc trữ tình Buôn Đôn', url: 'https://vhttdl.daklak.gov.vn/Articles/Detail/168' },
      { title: 'Cổng thông tin tỉnh Đắk Lắk – Dừng kinh doanh dịch vụ cưỡi voi tại Trung tâm Du lịch Cầu treo Buôn Đôn', url: 'https://daklak.gov.vn/dich-vu-du-lich/-/asset_publisher/bDngMUmMrWIw/content/dung-kinh-doanh-dich-vu-cuoi-voi-tai-trung-tam-du-lich-cau-treo-buon-on-tu-ngay-10-2' },
      { title: 'Cổng thông tin tỉnh Đắk Lắk – Xây dựng thương hiệu du lịch Buôn Đôn gắn với bảo tồn voi và bản sắc văn hóa địa phương', url: 'https://daklak.gov.vn/en/-/chu-tich-ubnd-tinh-o-huu-huy-yeu-cau-xay-dung-thuong-hieu-du-lich-buon-on-gan-voi-bao-ton-voi-va-ban-sac-van-hoa-ia-phuong' }
    ]
  },  {
    id: 11,
    name: 'Buôn Jun',
    category: 'Buôn làng văn hóa và du lịch',
    aliases: ['buon jun', 'jun hồ lắk', 'buôn jun hồ lắk'],
    keywords: ['buôn jun', 'jun', 'người m’nông', 'người mnông', 'm nông', 'văn hóa mnông', 'hồ lắk', 'du lịch cộng đồng buôn jun', 'liên sơn'],
    location: 'Buôn Jun nằm tại khu vực hồ Lắk, tỉnh Đắk Lắk. Bài công bố điểm đến năm 2024 ghi địa điểm tại thị trấn Liên Sơn, huyện Lắk theo đơn vị hành chính tại thời điểm đăng bài.',
    history: 'Ngày 06/12/2024, tỉnh tổ chức công bố Buôn Jun là điểm đến du lịch cộng đồng. Bài công bố ghi nhận thời điểm đó buôn có 117 hộ, 450 nhân khẩu và khoảng 95% là người M’nông; đây là số liệu tại thời điểm công bố, không nên mặc định là số liệu hiện tại.',
    architecture: 'Buôn Jun gắn với không gian cư trú truyền thống của người M’nông quanh hồ Lắk. Mô tả chi tiết về kiểu nhà, vật liệu và cấu trúc kiến trúc từng ngôi nhà cần được xác minh tại địa phương.',
    culture: 'Bản sắc cộng đồng M’nông được thể hiện qua đời sống sinh hoạt, lao động, ẩm thực và các giá trị văn hóa truyền thống được người dân gìn giữ.',
    customs: 'Phong tục, nghi lễ và sinh hoạt truyền thống cần được ghi nhận theo lời kể của cộng đồng M’nông tại buôn, tránh dùng mô tả chung cho tất cả nhóm M’nông ở các địa bàn khác.',
    tourism: 'Buôn Jun được công bố là điểm đến du lịch cộng đồng vào tháng 12/2024. Có thể giới thiệu trải nghiệm tìm hiểu văn hóa M’nông, cảnh quan hồ Lắk và đời sống địa phương theo chương trình do cộng đồng tổ chức.',
    information: 'Buôn Jun là buôn làng của người M’nông nằm trong khu vực hồ Lắk, được công bố là điểm đến du lịch cộng đồng vào ngày 06/12/2024. Theo số liệu trong bài công bố tại thời điểm đó, buôn có 117 hộ, 450 nhân khẩu và 95% cư dân là người M’nông.',
    sources: [
      { title: 'Cổng thông tin tỉnh Đắk Lắk – Công bố điểm đến du lịch cộng đồng buôn Jun', url: 'https://daklak.gov.vn/-/cong-bo-iem-en-du-lich-cong-ong-buon-jun-huyen-lak' },
      { title: 'Cổng thông tin tỉnh Đắk Lắk – Các điểm tham quan du lịch', url: 'https://daklak.gov.vn/-/cac-iem-tham-quan-du-lich' }
    ]
  },
  {
    id: 12,
    name: 'Buôn Kli A',
    category: 'Buôn làng văn hóa và du lịch',
    aliases: ['kli a', 'buon kli a', 'buôn kli a đạt hiếu'],
    keywords: ['buôn kli a', 'kli a', 'đạt hiếu', 'buôn hồ', 'lễ cúng bến nước', 'bến nước êđê', 'du lịch cộng đồng kli a', 'người êđê'],
    location: 'Buôn Kli A thuộc khu vực Buôn Hồ, tỉnh Đắk Lắk. Cần cập nhật tên đơn vị hành chính hiện hành trên bản đồ theo dữ liệu địa phương mới nhất.',
    history: 'Buôn Kli A là không gian sinh sống của cộng đồng người Êđê. Địa phương đã giới thiệu nơi đây là điểm du lịch cộng đồng, gắn với việc bảo tồn các giá trị văn hóa truyền thống.',
    architecture: 'Không gian buôn làng gắn với nhà ở và nhà dài truyền thống Êđê. Chưa bổ sung số lượng nhà dài hoặc mô tả kiến trúc chi tiết vì cần nguồn kiểm kê tại buôn.',
    culture: 'Một giá trị văn hóa tiêu biểu được cơ quan văn hóa địa phương ghi nhận tại buôn là lễ cúng bến nước, thể hiện sự coi trọng nguồn nước và sinh hoạt cộng đồng.',
    customs: 'Theo bài viết của Sở Văn hóa, Thể thao và Du lịch Đắk Lắk ngày 29/01/2021, lễ cúng bến nước được tổ chức sau khi thu hoạch vụ mùa và gồm ba phần: lễ cầu hồn tại nhà văn hóa cộng đồng, lễ cúng tại bến nước và lễ cúng chủ bến nước. Nghi thức cụ thể cần được trình bày như tư liệu của buôn Kli A, không khái quát cho mọi cộng đồng Êđê.',
    tourism: 'Cổng thông tin tỉnh giới thiệu tại Buôn Kli A có thể tìm hiểu ẩm thực Êđê, cồng chiêng, âm nhạc dân gian, nghề làm rượu cần, trải nghiệm nông nghiệp và lưu trú cộng đồng. Các hoạt động thực tế cần xác nhận với đơn vị tổ chức trước khi đăng giờ hoặc lịch tham quan.',
    information: 'Buôn Kli A là không gian văn hóa cộng đồng người Êđê tại khu vực Buôn Hồ. Một nét văn hóa tiêu biểu được ghi nhận tại đây là lễ cúng bến nước, nghi lễ thể hiện sự trân trọng nguồn nước và mong ước cuộc sống bình an, mùa màng thuận lợi.',
    sources: [
      { title: 'Sở Văn hóa, Thể thao và Du lịch Đắk Lắk – Lễ cúng bến nước của đồng bào Êđê tại buôn Kli A', url: 'https://vhttdl.daklak.gov.vn/Articles/Detail/9808' },
      { title: 'Cổng thông tin tỉnh Đắk Lắk – Các điểm tham quan du lịch', url: 'https://daklak.gov.vn/-/cac-iem-tham-quan-du-lich' },
      { title: 'Sở Văn hóa, Thể thao và Du lịch Đắk Lắk – Lễ công bố Du lịch cộng đồng buôn Kli A', url: 'https://vhttdl.daklak.gov.vn/le-cong-bo-du-lich-cong-dong-buon-kli-a-phuong-dat-hieu-thi-xa-buon-ho-14975.html' }
    ]
  },
  {
    id: 13,
    name: 'Buôn Tơng Jǔ',
    category: 'Buôn làng văn hóa và du lịch',
    aliases: ['buôn tong ju', 'tong ju', 'tơng jú', 'buon tong ju', 'buôn tơng jú'],
    keywords: ['buôn tơng jǔ', 'buôn tong ju', 'tong ju', 'tơng jú', 'ea kao', 'dệt thổ cẩm tơng bông', 'hợp tác xã tơng bông', 'du lịch cộng đồng tơng jǔ', 'thổ cẩm êđê', 'ẩm thực êđê'],
    location: 'Buôn Tơng Jǔ nằm tại khu vực Ea Kao, tỉnh Đắk Lắk. Hợp tác xã Dệt thổ cẩm Tơng Bông được địa phương giới thiệu đặt tại buôn.',
    history: 'Buôn Tơng Jǔ được địa phương giới thiệu là điểm đến du lịch cộng đồng gắn với văn hóa Êđê. Các hoạt động quảng bá gần đây đưa sản phẩm thổ cẩm và ẩm thực địa phương lên nền tảng số.',
    architecture: 'Không gian buôn làng gắn với kiến trúc và sinh hoạt truyền thống Êđê. Chưa có đủ nguồn chuyên biệt trong dữ liệu hiện tại để mô tả chính xác số lượng, niên đại hoặc cấu trúc các nhà dài tại buôn.',
    culture: 'Nghề dệt thổ cẩm, ẩm thực và bản sắc Êđê là những nội dung được địa phương nhấn mạnh khi quảng bá Buôn Tơng Jǔ. Hợp tác xã Dệt thổ cẩm Tơng Bông là một đầu mối giới thiệu nghề dệt tại đây.',
    customs: 'Các phong tục Êđê tại buôn cần được ghi nhận từ người dân và nghệ nhân địa phương. Không suy diễn ý nghĩa của hoa văn hoặc nghi lễ nếu chưa có lời giải thích được xác nhận.',
    tourism: 'Có thể giới thiệu hoạt động tìm hiểu thổ cẩm, sản phẩm thủ công và ẩm thực địa phương. Ngày 11/01/2026, UBND phường Ea Kao tổ chức chương trình trực tuyến tại Hợp tác xã Dệt thổ cẩm Tơng Bông để quảng bá văn hóa, con người và sản phẩm của buôn.',
    information: 'Buôn Tơng Jǔ thuộc khu vực Ea Kao, là điểm đến du lịch cộng đồng gắn với văn hóa người Êđê. Nơi đây được biết đến với nghề dệt thổ cẩm và Hợp tác xã Dệt thổ cẩm Tơng Bông. Hoạt động quảng bá văn hóa, ẩm thực và sản phẩm địa phương cũng được triển khai trên nền tảng số.',
    sources: [
      { title: 'UBND phường Ea Kao – Buôn Tơng Jǔ: Thổ cẩm và ẩm thực Êđê bước vào không gian số', url: 'https://eakao.daklak.gov.vn/buon-tong-ju-ea-kao-xin-chao-khi-tho-cam-am-thuc-e-de-buoc-vao-khong-gian-so-12096.html' },
      { title: 'UBND thành phố Buôn Ma Thuột – Lễ công bố điểm đến du lịch cộng đồng Buôn Tơng Jǔ', url: 'https://buonmathuot.daklak.gov.vn/le-cong-bo-diem-den-du-lich-cong-dong-buon-tong-ju-xa-eakao-tp-buon-ma-thuot-9738.html' }
    ]
  },
  {
    id: 14,
    name: 'Tháp Yang Prông',
    category: 'Di tích kiến trúc',
    aliases: ['yang prong', 'tháp chăm yang prông', 'thap yang prong', 'tháp chăm ea rôk'],
    keywords: ['yang prông', 'yang prong', 'tháp yang prông', 'tháp chăm', 'chăm pa', 'kiến trúc chăm', 'di tích quốc gia', 'di tích kiến trúc', 'ea rôk', 'ea h’leo'],
    location: 'Tháp Yang Prông nằm tại khu vực xã Ea Rốk, tỉnh Đắk Lắk, bên dòng Ea H’leo theo thông tin giới thiệu của Cổng thông tin tỉnh.',
    history: 'Tháp được xây dựng vào cuối thế kỷ XIII dưới thời vua Chăm Jaya Sinhavaman III. Ngày 03/08/1991, công trình được xếp hạng di tích kiến trúc quốc gia theo thông tin của Cổng thông tin tỉnh Đắk Lắk.',
    architecture: 'Tháp là công trình kiến trúc Chăm bằng gạch nung đỏ, xây trên nền cao bằng đá xanh. Đây là một di tích có giá trị nghiên cứu về kiến trúc Chăm Pa và dấu ấn giao lưu văn hóa ở Tây Nguyên.',
    culture: 'Yang Prông là dấu tích kiến trúc Chăm Pa tại Tây Nguyên, cho thấy sự đa dạng về lịch sử và văn hóa của vùng đất Đắk Lắk. Khi giới thiệu cần phân biệt giá trị lịch sử của di tích với các truyền thuyết địa phương.',
    customs: 'Không tự gán nghi lễ hoặc tập quán đang thực hành tại tháp nếu chưa có tư liệu xác nhận. Khi tham quan di tích, cần tuân thủ quy định bảo vệ di tích và hướng dẫn tại chỗ.',
    tourism: 'Có thể giới thiệu tháp như điểm tham quan, học tập và nghiên cứu lịch sử kiến trúc Chăm Pa. Cần kiểm tra tình trạng mở cửa, đường đi và quy định tham quan trước khi cung cấp thông tin thực tế cho du khách.',
    information: 'Tháp Yang Prông là di tích kiến trúc Chăm Pa nằm tại khu vực xã Ea Rốk, tỉnh Đắk Lắk. Công trình được xây dựng vào cuối thế kỷ XIII bằng gạch nung đỏ trên nền cao bằng đá xanh và được xếp hạng di tích kiến trúc quốc gia ngày 03/08/1991.',
    sources: [
      { title: 'Cổng thông tin tỉnh Đắk Lắk – Di tích kiến trúc quốc gia: Tháp Yang Prông', url: 'https://daklak.gov.vn/-/di-tich-quoc-gia' }
    ]
  }
]

export default culturalData