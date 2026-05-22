/**
 * pages/shop/detail/detail.js —— 商品详情
 * 知识点：
 *  1) 接收路由参数 options.id
 *  2) 多按钮交互（步进器、加购、立即购买）
 */
const shopData = require('../shop-data.js');
const { formatPrice, toast } = require('../../../utils/util.js');

Page({
  data: {
    product: null,
    quantity: 1,
    cartCount: 0,
  },

  onLoad(options) {
    const id = options && options.id;
    const p = shopData.getProductById(id);
    if (!p) {
      toast('商品不存在');
      setTimeout(() => wx.navigateBack(), 800);
      return;
    }
    this.setData({
      product: {
        ...p,
        priceText: formatPrice(p.price),
        originPriceText: formatPrice(p.originPrice),
      },
      cartCount: shopData.getCartCount(),
    });
  },

  /**
   * 数量步进器
   */
  onMinus() {
    if (this.data.quantity <= 1) return;
    this.setData({ quantity: this.data.quantity - 1 });
  },

  onPlus() {
    if (this.data.quantity >= 99) return;
    this.setData({ quantity: this.data.quantity + 1 });
  },

  /**
   * 加入购物车
   */
  onAddToCart() {
    shopData.addToCart(this.data.product.id, this.data.quantity);
    this.setData({ cartCount: shopData.getCartCount() });
    toast('已加入购物车', 'success');
  },

  /**
   * 立即购买：仅结算当前商品 → 把购物车里其他商品都设为未勾选，把当前商品勾选并加车
   */
  onBuyNow() {
    // 先把购物车里所有商品取消勾选
    shopData.setAllChecked(false);
    // 加入当前商品（addToCart 默认 checked=true，但若已存在则保留原 checked）
    shopData.addToCart(this.data.product.id, this.data.quantity);
    // 显式确保当前商品被勾选
    const list = shopData.getCart();
    const item = list.find((i) => i.id === this.data.product.id);
    if (item && item.checked === false) {
      shopData.toggleChecked(this.data.product.id);
    }
    wx.navigateTo({ url: '/pages/shop/checkout/checkout' });
  },

  onGoCart() {
    wx.navigateTo({ url: '/pages/shop/cart/cart' });
  },
});
