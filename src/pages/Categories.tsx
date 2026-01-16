import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import { categories } from '@/data/products';
import { ArrowRight } from 'lucide-react';

const Categories = () => {
  return (
    <>
      <Helmet>
        <title>Danh Mục Sản Phẩm | Đông Y Việt</title>
        <meta name="description" content="Khám phá các danh mục sản phẩm đông y: thảo dược, thiết bị đông y, cao đông y, trà thảo mộc, tinh dầu và thực phẩm bổ sung." />
      </Helmet>
      <Layout>
        <div className="bg-primary py-10">
          <div className="container">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
              Danh Mục Sản Phẩm
            </h1>
            <p className="text-primary-foreground/70 mt-2">
              Khám phá các sản phẩm đông y theo từng danh mục
            </p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/danh-muc/${category.slug}`}
                className="group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-80 rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                    <h2 className="font-display text-2xl font-bold mb-2">{category.name}</h2>
                    <p className="text-primary-foreground/80 mb-4">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{category.productCount} sản phẩm</span>
                      <span className="flex items-center gap-1 font-medium group-hover:gap-2 transition-all">
                        Xem thêm <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Categories;
