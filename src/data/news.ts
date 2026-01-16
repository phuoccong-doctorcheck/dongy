export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  readTime: number;
}

export const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "Công dụng thần kỳ của Đông Trùng Hạ Thảo đối với sức khỏe",
    slug: "cong-dung-than-ky-cua-dong-trung-ha-thao",
    excerpt: "Đông trùng hạ thảo được xem là một trong những vị thuốc quý hiếm nhất trong y học cổ truyền phương Đông...",
    content: `Đông trùng hạ thảo (Cordyceps sinensis) là một loại dược liệu quý hiếm được sử dụng trong y học cổ truyền Trung Hoa từ hàng nghìn năm nay.

## Nguồn gốc
Đông trùng hạ thảo được tìm thấy ở những vùng núi cao trên 3000m, chủ yếu ở Tây Tạng, Nepal và một số vùng núi cao của Trung Quốc.

## Công dụng
1. **Tăng cường miễn dịch**: Nghiên cứu cho thấy đông trùng hạ thảo có khả năng kích thích hệ miễn dịch
2. **Cải thiện chức năng gan thận**: Giúp bảo vệ và phục hồi chức năng gan thận
3. **Tăng cường sinh lực**: Được sử dụng như một loại thuốc bổ dương tự nhiên
4. **Chống lão hóa**: Chứa nhiều chất chống oxy hóa`,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800",
    author: "BS. Nguyễn Văn An",
    date: "2024-01-15",
    category: "Thảo Dược",
    readTime: 5,
  },
  {
    id: "2",
    title: "Hướng dẫn sử dụng giác hơi đúng cách tại nhà",
    slug: "huong-dan-su-dung-giac-hoi-dung-cach",
    excerpt: "Giác hơi là phương pháp trị liệu cổ truyền được sử dụng rộng rãi. Bài viết này sẽ hướng dẫn bạn cách thực hiện an toàn...",
    content: `Giác hơi là một phương pháp trị liệu có nguồn gốc từ Trung Quốc cổ đại, được sử dụng để điều trị nhiều bệnh lý khác nhau.

## Chuẩn bị
- Bộ cốc giác hơi chất lượng
- Dầu massage hoặc vaseline
- Khăn sạch

## Các bước thực hiện
1. Vệ sinh vùng da cần giác hơi
2. Thoa dầu massage lên da
3. Đặt cốc và tạo chân không
4. Giữ cốc trong 5-15 phút
5. Tháo cốc nhẹ nhàng`,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800",
    author: "ThS. Trần Thị Bình",
    date: "2024-01-10",
    category: "Thiết Bị",
    readTime: 7,
  },
  {
    id: "3",
    title: "5 loại trà thảo mộc tốt nhất cho sức khỏe mùa đông",
    slug: "5-loai-tra-thao-moc-tot-nhat-mua-dong",
    excerpt: "Mùa đông là thời điểm cơ thể cần được bảo vệ và bồi bổ. Những loại trà thảo mộc sau đây sẽ giúp bạn khỏe mạnh hơn...",
    content: `Mùa đông là thời điểm cơ thể dễ bị suy giảm sức đề kháng. Các loại trà thảo mộc sau đây sẽ giúp bạn giữ ấm và tăng cường sức khỏe.

## 1. Trà Gừng
- Làm ấm cơ thể
- Hỗ trợ tiêu hóa
- Giảm buồn nôn

## 2. Trà Quế
- Kiểm soát đường huyết
- Kháng viêm tự nhiên

## 3. Trà Nhân Sâm
- Tăng cường năng lượng
- Cải thiện trí nhớ

## 4. Trà Atiso
- Thanh nhiệt giải độc
- Mát gan

## 5. Trà Hoa Cúc
- An thần, giảm stress
- Cải thiện giấc ngủ`,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800",
    author: "DS. Lê Văn Cường",
    date: "2024-01-05",
    category: "Sức Khỏe",
    readTime: 4,
  },
  {
    id: "4",
    title: "Bí quyết chọn mua thảo dược chất lượng",
    slug: "bi-quyet-chon-mua-thao-duoc-chat-luong",
    excerpt: "Làm sao để phân biệt thảo dược thật và giả? Bài viết chia sẻ những kinh nghiệm quý báu từ các chuyên gia...",
    content: `Thị trường thảo dược hiện nay có nhiều sản phẩm kém chất lượng. Dưới đây là những mẹo giúp bạn chọn được thảo dược tốt.

## Kiểm tra nguồn gốc
- Yêu cầu giấy chứng nhận xuất xứ
- Mua từ các nhà phân phối uy tín

## Quan sát hình thức
- Màu sắc tự nhiên
- Không bị mốc, ẩm
- Mùi thơm đặc trưng

## Giá cả hợp lý
- Không mua sản phẩm quá rẻ
- So sánh giá từ nhiều nguồn`,
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800",
    author: "PGS.TS. Phạm Đình Dũng",
    date: "2024-01-01",
    category: "Kiến Thức",
    readTime: 6,
  },
];

export const getNewsArticleBySlug = (slug: string): NewsArticle | undefined => {
  return newsArticles.find(a => a.slug === slug);
};
