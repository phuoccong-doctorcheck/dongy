import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  
  const pageTitle = items.length > 0 
    ? `Giỏ Hàng (${items.length}) | Đông Y Việt`
    : 'Giỏ Hàng | Đông Y Việt';


  if (items.length === 0) {
    return (
      <>
        <Helmet>
          <title>Giỏ Hàng | Đông Y Việt</title>
        </Helmet>
        <Layout>
          <div className="container py-16 text-center">
            <ShoppingBag className="w-20 h-20 mx-auto text-muted-foreground mb-4" />
            <h1 className="font-display text-2xl font-bold mb-4">Giỏ hàng trống</h1>
            <p className="text-muted-foreground mb-8">Bạn chưa có sản phẩm nào trong giỏ hàng</p>
            <Button asChild variant="heroPrimary" size="lg">
              <Link to="/san-pham">Tiếp tục mua sắm</Link>
            </Button>
          </div>
        </Layout>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>
      <Layout>
        <div className="bg-primary py-10">
          <div className="container">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
              Giỏ Hàng
            </h1>
            <p className="text-primary-foreground/70 mt-2">{items.length} sản phẩm</p>
          </div>
        </div>

        <div className="container py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map(item => (
                <div
                  key={item.product.id}
                  className="bg-card rounded-xl p-4 shadow-soft flex gap-4"
                >
                  <Link to={`/san-pham/${item.product.slug}`} className="shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/san-pham/${item.product.slug}`}
                      className="font-display font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.product.category}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      <span className="text-lg font-bold text-primary">
                        {formatPrice(item.product.price)}
                      </span>
                      <div className="flex items-center border rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2 hover:bg-muted transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-2 hover:bg-muted transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-destructive hover:text-destructive/80 p-2"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <div className="hidden md:block text-right">
                    <span className="font-bold text-lg">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}

              <div className="flex justify-between items-center pt-4">
                <Button variant="outline" onClick={clearCart}>
                  Xóa tất cả
                </Button>
                <Button asChild variant="ghost">
                  <Link to="/san-pham">Tiếp tục mua sắm</Link>
                </Button>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl p-6 shadow-soft sticky top-24">
                <h2 className="font-display text-xl font-bold mb-6">Tóm Tắt Đơn Hàng</h2>
                <div className="space-y-4 pb-6 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tạm tính</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phí vận chuyển</span>
                    <span>{totalPrice >= 500000 ? 'Miễn phí' : formatPrice(30000)}</span>
                  </div>
                </div>
                <div className="flex justify-between py-6 text-lg font-bold">
                  <span>Tổng cộng</span>
                  <span className="text-primary">
                    {formatPrice(totalPrice >= 500000 ? totalPrice : totalPrice + 30000)}
                  </span>
                </div>
                <Button asChild variant="hero" size="lg" className="w-full">
                  <Link to="/thanh-toan">
                    Tiến hành thanh toán
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-4">
                  Miễn phí vận chuyển cho đơn hàng từ 500.000đ
                </p>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Cart;
