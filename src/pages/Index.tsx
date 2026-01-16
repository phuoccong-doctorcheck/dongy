import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import AboutPreview from '@/components/home/AboutPreview';
import NewsPreview from '@/components/home/NewsPreview';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Đông Y Việt - Sản Phẩm Đông Y & Thảo Dược Chính Hãng</title>
        <meta
          name="description"
          content="Đông Y Việt chuyên cung cấp sản phẩm đông y chính hãng, thảo dược quý, thiết bị y học cổ truyền. Miễn phí vận chuyển, đảm bảo chất lượng 100%."
        />
        <meta
          name="keywords"
          content="đông y, thảo dược, y học cổ truyền, nhân sâm, linh chi, đông trùng hạ thảo, giác hơi, châm cứu"
        />
      </Helmet>
      <Layout>
        <HeroSection />
        <CategorySection />
        <FeaturedProducts />
        <AboutPreview />
        <NewsPreview />
      </Layout>
    </>
  );
};

export default Index;
