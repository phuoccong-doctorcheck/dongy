import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Truck, Award } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 herb-pattern opacity-30" />

      <div className="container relative py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-primary-foreground animate-fade-in">
            <span className="inline-block px-4 py-1 bg-primary-foreground/10 rounded-full text-sm font-medium mb-6">
              ✨ Tinh Hoa Y Học Cổ Truyền
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Đông Y Việt
              <span className="block text-gold mt-2">Sức Khỏe Từ Thiên Nhiên</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl">
              Khám phá bộ sưu tập thảo dược quý, sản phẩm đông y chính hãng và thiết bị y học cổ truyền chất lượng cao. Cam kết nguồn gốc rõ ràng, hiệu quả vượt trội.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="xl">
                <Link to="/san-pham">
                  Khám Phá Ngay
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Link to="/gioi-thieu">Tìm Hiểu Thêm</Link>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-up">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600"
                alt="Thảo dược đông y"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-primary-foreground/10 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            {
              icon: Shield,
              title: 'Chính Hãng 100%',
              description: 'Cam kết nguồn gốc rõ ràng, chất lượng đảm bảo',
            },
            {
              icon: Truck,
              title: 'Giao Hàng Toàn Quốc',
              description: 'Miễn phí vận chuyển đơn hàng trên 500.000đ',
            },
            {
              icon: Award,
              title: 'Tư Vấn Chuyên Nghiệp',
              description: 'Đội ngũ dược sĩ hỗ trợ 24/7',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 bg-primary-foreground/5 rounded-xl backdrop-blur-sm"
            >
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center shrink-0">
                <feature.icon className="h-6 w-6 text-foreground" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-primary-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-primary-foreground/70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
