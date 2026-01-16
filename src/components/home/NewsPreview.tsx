import { Link } from 'react-router-dom';
import { newsArticles } from '@/data/news';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

const NewsPreview = () => {
  const latestNews = newsArticles.slice(0, 3);

  return (
    <section className="py-16 bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Tin Tức & Kiến Thức
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2">
            Cập Nhật Từ Chuyên Gia
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {latestNews.map((article, index) => (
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
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs font-medium text-secondary uppercase tracking-wider mb-2">
                    {article.category}
                  </span>
                  <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-3">
                    {article.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{new Date(article.date).toLocaleDateString('vi-VN')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{article.readTime} phút đọc</span>
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/tin-tuc"
            className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
          >
            Xem tất cả bài viết
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewsPreview;
