import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import { newsArticles } from '@/data/news';
import { Calendar, Clock, User } from 'lucide-react';

const News = () => {
  return (
    <>
      <Helmet>
        <title>Tin Tức & Kiến Thức Đông Y | Đông Y Việt</title>
        <meta name="description" content="Cập nhật tin tức, kiến thức về đông y, thảo dược và phương pháp chăm sóc sức khỏe tự nhiên từ các chuyên gia." />
      </Helmet>
      <Layout>
        <div className="bg-primary py-10">
          <div className="container">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
              Tin Tức & Kiến Thức
            </h1>
            <p className="text-primary-foreground/70 mt-2">
              Cập nhật thông tin mới nhất về đông y và sức khỏe
            </p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article, index) => (
              <Link
                key={article.id}
                to={`/tin-tuc/${article.slug}`}
                className="group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <article className="bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-xs font-medium text-secondary uppercase tracking-wider mb-2">
                      {article.category}
                    </span>
                    <h2 className="font-display text-xl font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-3">
                      {article.title}
                    </h2>
                    <p className="text-muted-foreground line-clamp-3 mb-4 flex-1">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t border-border">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(article.date).toLocaleDateString('vi-VN')}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{article.readTime} phút</span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default News;
