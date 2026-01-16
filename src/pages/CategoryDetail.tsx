import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import ProductCard from '@/components/products/ProductCard';
import { categories, getProductsByCategory } from '@/data/products';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const CategoryDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find(c => c.slug === slug);
  const products = getProductsByCategory(slug || '');

  if (!category) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Không tìm thấy danh mục</h1>
          <Button asChild>
            <Link to="/danh-muc">Quay lại danh mục</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>{category.name} | Đông Y Việt</title>
        <meta name="description" content={category.description} />
      </Helmet>
      <Layout>
        {/* Hero */}
        <div className="relative h-64 md:h-80">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/40" />
          <div className="absolute inset-0 flex items-center">
            <div className="container">
              <nav className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-4">
                <Link to="/" className="hover:text-primary-foreground">Trang chủ</Link>
                <ChevronRight className="h-4 w-4" />
                <Link to="/danh-muc" className="hover:text-primary-foreground">Danh mục</Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-primary-foreground">{category.name}</span>
              </nav>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
                {category.name}
              </h1>
              <p className="text-primary-foreground/80 mt-2 max-w-xl">{category.description}</p>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="container py-12">
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">Chưa có sản phẩm trong danh mục này</p>
              <Button asChild variant="outline" className="mt-4">
                <Link to="/san-pham">Xem tất cả sản phẩm</Link>
              </Button>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
};

export default CategoryDetail;
