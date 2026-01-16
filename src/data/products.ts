export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  categorySlug: string;
  tags: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  featured: boolean;
  benefits: string[];
  ingredients?: string[];
  usage?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Thảo Dược",
    slug: "thao-duoc",
    description: "Các loại thảo dược quý từ thiên nhiên",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400",
    productCount: 24,
  },
  {
    id: "2",
    name: "Thiết Bị Đông Y",
    slug: "thiet-bi-dong-y",
    description: "Thiết bị châm cứu, giác hơi và massage",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400",
    productCount: 18,
  },
  {
    id: "3",
    name: "Cao Đông Y",
    slug: "cao-dong-y",
    description: "Các loại cao bổ dưỡng truyền thống",
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=400",
    productCount: 15,
  },
  {
    id: "4",
    name: "Trà Thảo Mộc",
    slug: "tra-thao-moc",
    description: "Trà thanh nhiệt, giải độc cơ thể",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
    productCount: 20,
  },
  {
    id: "5",
    name: "Tinh Dầu",
    slug: "tinh-dau",
    description: "Tinh dầu thiên nhiên thư giãn",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400",
    productCount: 12,
  },
  {
    id: "6",
    name: "Thực Phẩm Bổ Sung",
    slug: "thuc-pham-bo-sung",
    description: "Vitamin và khoáng chất từ thiên nhiên",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=400",
    productCount: 30,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Đông Trùng Hạ Thảo Cao Cấp",
    slug: "dong-trung-ha-thao-cao-cap",
    description: "Đông trùng hạ thảo nguyên chất từ Tây Tạng, được thu hoạch và chế biến theo phương pháp truyền thống. Sản phẩm giúp tăng cường sức khỏe, nâng cao hệ miễn dịch và cải thiện chức năng gan thận.",
    shortDescription: "Tăng cường sức khỏe, nâng cao miễn dịch",
    price: 2500000,
    originalPrice: 3000000,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
    images: [
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600",
    ],
    category: "Thảo Dược",
    categorySlug: "thao-duoc",
    tags: ["bổ thận", "tăng đề kháng", "cao cấp"],
    rating: 4.9,
    reviews: 128,
    inStock: true,
    featured: true,
    benefits: ["Tăng cường miễn dịch", "Bổ thận tráng dương", "Cải thiện giấc ngủ", "Chống lão hóa"],
    ingredients: ["Đông trùng hạ thảo 100%"],
    usage: "Dùng 2-3g mỗi ngày, hãm với nước sôi hoặc ngâm rượu",
  },
  {
    id: "2",
    name: "Bộ Giác Hơi Chuyên Nghiệp",
    slug: "bo-giac-hoi-chuyen-nghiep",
    description: "Bộ giác hơi 12 cốc với các kích thước khác nhau, phù hợp cho mọi vùng cơ thể. Chất liệu nhựa cao cấp an toàn, bền đẹp.",
    shortDescription: "Bộ 12 cốc giác hơi chuyên nghiệp",
    price: 350000,
    originalPrice: 450000,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600",
    images: [
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600",
    ],
    category: "Thiết Bị Đông Y",
    categorySlug: "thiet-bi-dong-y",
    tags: ["giác hơi", "massage", "thư giãn"],
    rating: 4.7,
    reviews: 89,
    inStock: true,
    featured: true,
    benefits: ["Giảm đau nhức", "Lưu thông khí huyết", "Thư giãn cơ bắp", "Detox cơ thể"],
    usage: "Đặt cốc lên vùng da cần điều trị, bơm hút chân không",
  },
  {
    id: "3",
    name: "Cao Hồng Sâm Hàn Quốc",
    slug: "cao-hong-sam-han-quoc",
    description: "Cao hồng sâm 6 năm tuổi nhập khẩu từ Hàn Quốc, chiết xuất 100% từ nhân sâm tự nhiên. Bổ sung năng lượng, tăng cường trí nhớ.",
    shortDescription: "Cao hồng sâm Hàn Quốc 6 năm tuổi",
    price: 1800000,
    originalPrice: 2200000,
    image: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=600",
    images: [
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=600",
    ],
    category: "Cao Đông Y",
    categorySlug: "cao-dong-y",
    tags: ["hồng sâm", "Hàn Quốc", "bổ dưỡng"],
    rating: 4.8,
    reviews: 156,
    inStock: true,
    featured: true,
    benefits: ["Tăng cường thể lực", "Cải thiện trí nhớ", "Chống mệt mỏi", "Làm đẹp da"],
    ingredients: ["Cao hồng sâm 100%", "Mật ong nguyên chất"],
    usage: "Uống 1-2 thìa mỗi ngày, pha với nước ấm",
  },
  {
    id: "4",
    name: "Trà Atiso Đà Lạt",
    slug: "tra-atiso-da-lat",
    description: "Trà atiso 100% nguyên chất từ Đà Lạt, giúp thanh nhiệt, mát gan, lợi tiểu. Sản phẩm hữu cơ, không chất bảo quản.",
    shortDescription: "Thanh nhiệt, mát gan, lợi tiểu",
    price: 180000,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
    images: [
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
    ],
    category: "Trà Thảo Mộc",
    categorySlug: "tra-thao-moc",
    tags: ["atiso", "thanh nhiệt", "hữu cơ"],
    rating: 4.6,
    reviews: 203,
    inStock: true,
    featured: false,
    benefits: ["Thanh nhiệt giải độc", "Mát gan", "Hỗ trợ tiêu hóa", "Giảm cholesterol"],
    ingredients: ["Hoa atiso", "Thân atiso", "Lá atiso"],
    usage: "Hãm 1-2 túi với 200ml nước sôi, uống 2-3 lần/ngày",
  },
  {
    id: "5",
    name: "Tinh Dầu Tràm Huế",
    slug: "tinh-dau-tram-hue",
    description: "Tinh dầu tràm nguyên chất từ Huế, chiết xuất bằng phương pháp chưng cất truyền thống. Kháng khuẩn, chống viêm hiệu quả.",
    shortDescription: "Tinh dầu tràm nguyên chất 100%",
    price: 120000,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600",
    ],
    category: "Tinh Dầu",
    categorySlug: "tinh-dau",
    tags: ["tràm", "kháng khuẩn", "Huế"],
    rating: 4.5,
    reviews: 167,
    inStock: true,
    featured: false,
    benefits: ["Kháng khuẩn", "Giảm ho", "Thông mũi", "Xoa bóp massage"],
    usage: "Thoa trực tiếp lên da hoặc xông hơi",
  },
  {
    id: "6",
    name: "Bộ Kim Châm Cứu Y Tế",
    slug: "bo-kim-cham-cuu-y-te",
    description: "Bộ kim châm cứu y tế cao cấp, tiệt trùng sẵn, dùng một lần. Đầu kim sắc bén, ít đau khi châm.",
    shortDescription: "Kim châm cứu tiệt trùng sẵn",
    price: 280000,
    originalPrice: 350000,
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600",
    images: [
      "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600",
    ],
    category: "Thiết Bị Đông Y",
    categorySlug: "thiet-bi-dong-y",
    tags: ["châm cứu", "y tế", "chuyên nghiệp"],
    rating: 4.8,
    reviews: 92,
    inStock: true,
    featured: true,
    benefits: ["Giảm đau", "Điều hòa khí huyết", "Chữa bệnh mãn tính"],
    usage: "Chỉ sử dụng bởi người có chuyên môn",
  },
  {
    id: "7",
    name: "Nhân Sâm Tươi Hàn Quốc",
    slug: "nhan-sam-tuoi-han-quoc",
    description: "Nhân sâm tươi 6 năm tuổi nhập khẩu trực tiếp từ Hàn Quốc. Củ to, mập, nhiều râu rễ.",
    shortDescription: "Sâm tươi 6 năm tuổi nhập khẩu",
    price: 3500000,
    originalPrice: 4000000,
    image: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600",
    images: [
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600",
    ],
    category: "Thảo Dược",
    categorySlug: "thao-duoc",
    tags: ["nhân sâm", "Hàn Quốc", "cao cấp"],
    rating: 4.9,
    reviews: 78,
    inStock: true,
    featured: true,
    benefits: ["Bồi bổ cơ thể", "Tăng sức đề kháng", "Chống lão hóa", "Cải thiện trí nhớ"],
    usage: "Ngâm rượu, hầm gà, hoặc cắt lát ngậm",
  },
  {
    id: "8",
    name: "Nấm Linh Chi Đỏ",
    slug: "nam-linh-chi-do",
    description: "Nấm linh chi đỏ núi cao, khô nguyên tai. Hỗ trợ điều trị ung thư, tăng cường miễn dịch.",
    shortDescription: "Linh chi đỏ núi cao nguyên tai",
    price: 850000,
    originalPrice: 1000000,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
    images: [
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
    ],
    category: "Thảo Dược",
    categorySlug: "thao-duoc",
    tags: ["linh chi", "tăng đề kháng", "bổ dưỡng"],
    rating: 4.7,
    reviews: 134,
    inStock: true,
    featured: false,
    benefits: ["Tăng cường miễn dịch", "Hỗ trợ điều trị ung thư", "An thần", "Bảo vệ gan"],
    usage: "Sắc nước uống hoặc hầm cùng thức ăn",
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug);
};

export const getProductsByCategory = (categorySlug: string): Product[] => {
  return products.filter(p => p.categorySlug === categorySlug);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.featured);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};
