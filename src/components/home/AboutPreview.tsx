import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

const AboutPreview = () => {
  const features = [
    'Hơn 20 năm kinh nghiệm trong lĩnh vực đông y',
    'Đội ngũ dược sĩ, bác sĩ y học cổ truyền',
    'Nguồn nguyên liệu được kiểm soát chặt chẽ',
    'Cam kết chất lượng, hoàn tiền nếu không hài lòng',
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600"
              alt="Về Đông Y Việt"
              className="rounded-2xl shadow-medium w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl shadow-soft max-w-xs hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center">
                  <span className="text-2xl font-bold text-foreground">20+</span>
                </div>
                <div>
                  <span className="text-2xl font-display font-bold text-foreground">Năm</span>
                  <p className="text-sm text-muted-foreground">Kinh nghiệm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Về Chúng Tôi
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              Đông Y Việt - Nơi Tinh Hoa Y Học Hội Tụ
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Đông Y Việt tự hào là đơn vị tiên phong trong việc cung cấp các sản phẩm đông y chính hãng, 
              thảo dược quý hiếm và thiết bị y học cổ truyền chất lượng cao tại Việt Nam. 
              Với sứ mệnh mang tinh hoa y học cổ truyền đến mọi gia đình, chúng tôi không ngừng nỗ lực 
              để đảm bảo mỗi sản phẩm đều đạt tiêu chuẩn chất lượng cao nhất.
            </p>

            <ul className="space-y-3 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <Button asChild variant="heroPrimary" size="lg">
              <Link to="/gioi-thieu">Tìm Hiểu Thêm</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
