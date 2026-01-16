import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import { CheckCircle, Award, Users, Leaf, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '20+', label: 'Năm kinh nghiệm' },
    { number: '50,000+', label: 'Khách hàng tin dùng' },
    { number: '500+', label: 'Sản phẩm chất lượng' },
    { number: '63', label: 'Tỉnh thành giao hàng' },
  ];

  const values = [
    {
      icon: Leaf,
      title: 'Tự Nhiên',
      description: 'Chúng tôi cam kết sử dụng 100% nguyên liệu tự nhiên, không hóa chất độc hại',
    },
    {
      icon: Award,
      title: 'Chất Lượng',
      description: 'Mọi sản phẩm đều được kiểm tra nghiêm ngặt, đạt tiêu chuẩn chất lượng cao nhất',
    },
    {
      icon: Heart,
      title: 'Tận Tâm',
      description: 'Đội ngũ chuyên gia luôn sẵn sàng tư vấn và hỗ trợ khách hàng 24/7',
    },
    {
      icon: Users,
      title: 'Cộng Đồng',
      description: 'Xây dựng cộng đồng yêu thích sức khỏe tự nhiên, chia sẻ kiến thức đông y',
    },
  ];

  const team = [
    {
      name: 'BS. Nguyễn Văn An',
      role: 'Giám đốc Y khoa',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300',
    },
    {
      name: 'ThS. Trần Thị Bình',
      role: 'Trưởng phòng Nghiên cứu',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300',
    },
    {
      name: 'DS. Lê Văn Cường',
      role: 'Dược sĩ trưởng',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Về Chúng Tôi | Đông Y Việt</title>
        <meta name="description" content="Đông Y Việt - Hơn 20 năm kinh nghiệm trong lĩnh vực cung cấp sản phẩm đông y chính hãng, thảo dược quý và thiết bị y học cổ truyền." />
      </Helmet>
      <Layout>
        {/* Hero */}
        <div className="relative h-80 md:h-96">
          <img
            src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1200"
            alt="Về Đông Y Việt"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient opacity-90" />
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                Về Đông Y Việt
              </h1>
              <p className="text-primary-foreground/80 max-w-2xl mx-auto px-4">
                Tinh Hoa Y Học Cổ Truyền - Sức Khỏe Từ Thiên Nhiên
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-card py-12 -mt-16 relative z-10">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-background rounded-2xl shadow-medium p-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <span className="text-3xl md:text-4xl font-bold text-gradient-gold font-display">
                    {stat.number}
                  </span>
                  <p className="text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Story */}
        <section className="py-16">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                  Câu Chuyện Của Chúng Tôi
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  Hành Trình 20 Năm Mang Đông Y Đến Mọi Nhà
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Đông Y Việt được thành lập năm 2004 với sứ mệnh mang tinh hoa y học cổ truyền 
                    Việt Nam và phương Đông đến với mọi gia đình. Từ một cửa hàng nhỏ tại TP. Hồ Chí Minh, 
                    chúng tôi đã phát triển thành hệ thống phân phối toàn quốc.
                  </p>
                  <p>
                    Với đội ngũ bác sĩ, dược sĩ y học cổ truyền giàu kinh nghiệm, chúng tôi không ngừng 
                    nghiên cứu và phát triển các sản phẩm đông y chất lượng cao, an toàn và hiệu quả.
                  </p>
                  <p>
                    Mỗi sản phẩm của Đông Y Việt đều được lựa chọn kỹ lưỡng từ nguồn nguyên liệu, 
                    qua quy trình sản xuất nghiêm ngặt, đảm bảo mang đến cho khách hàng những giải pháp 
                    sức khỏe tự nhiên tốt nhất.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600"
                  alt="Thảo dược"
                  className="rounded-2xl shadow-medium"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-muted/50">
          <div className="container">
            <div className="text-center mb-12">
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Giá Trị Cốt Lõi
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
                Cam Kết Của Chúng Tôi
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-card p-6 rounded-xl shadow-soft text-center">
                  <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16">
          <div className="container">
            <div className="text-center mb-12">
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Đội Ngũ Chuyên Gia
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
                Những Người Đồng Hành
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <div key={index} className="text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-soft"
                  />
                  <h3 className="font-display font-semibold text-lg">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;
