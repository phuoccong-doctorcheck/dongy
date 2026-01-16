import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import { getNewsArticleBySlug, newsArticles } from '@/data/news';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, ChevronRight, ArrowLeft } from 'lucide-react';

const NewsDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = getNewsArticleBySlug(slug || '');

  if (!article) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Không tìm thấy bài viết</h1>
          <Button asChild>
            <Link to="/tin-tuc">Quay lại tin tức</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const relatedArticles = newsArticles.filter(a => a.id !== article.id).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{article.title} | Đông Y Việt</title>
        <meta name="description" content={article.excerpt} />
      </Helmet>
      <Layout>
        {/* Breadcrumb */}
        <div className="bg-muted py-4">
          <div className="container">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary">Trang chủ</Link>
              <ChevronRight className="h-4 w-4" />
              <Link to="/tin-tuc" className="hover:text-primary">Tin tức</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground line-clamp-1">{article.title}</span>
            </nav>
          </div>
        </div>

        <article className="container py-12">
          <div className="max-w-3xl mx-auto">
            {/* Back Button */}
            <Link
              to="/tin-tuc"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              Quay lại tin tức
            </Link>

            {/* Header */}
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              {article.category}
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              {article.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(article.date).toLocaleDateString('vi-VN')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{article.readTime} phút đọc</span>
              </div>
            </div>

            {/* Featured Image */}
            <img
              src={article.image}
              alt={article.title}
              className="w-full aspect-video object-cover rounded-xl mb-8"
            />

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              {article.content.split('\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="font-display text-2xl font-bold mt-8 mb-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <p key={index} className="font-semibold">
                      {paragraph.replace(/\*\*/g, '')}
                    </p>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  return (
                    <li key={index} className="ml-4">
                      {paragraph.replace('- ', '')}
                    </li>
                  );
                }
                if (paragraph.match(/^\d+\./)) {
                  return (
                    <li key={index} className="ml-4 list-decimal">
                      {paragraph.replace(/^\d+\.\s*/, '')}
                    </li>
                  );
                }
                if (paragraph.trim()) {
                  return (
                    <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  );
                }
                return null;
              })}
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-16 pt-12 border-t border-border">
              <h2 className="font-display text-2xl font-bold mb-8 text-center">Bài Viết Liên Quan</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedArticles.map(related => (
                  <Link
                    key={related.id}
                    to={`/tin-tuc/${related.slug}`}
                    className="group bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-medium transition-all"
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={related.image}
                        alt={related.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-semibold group-hover:text-primary transition-colors line-clamp-2">
                        {related.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </Layout>
    </>
  );
};

export default NewsDetail;
