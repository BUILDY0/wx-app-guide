/**
 * pages/shop/list/list.js —— 商品列表
 * 综合知识点：
 *  1) 引入本地数据模块
 *  2) Tab 分类筛选
 *  3) 角标显示购物车数量
 *  4) 跳转详情页 / 购物车页
 */
const shopData = require('../shop-data.js');
const { formatPrice } = require('../../../utils/util.js');

Page({
  data: {
    categories: [
      { key: 'all', name: '全部' },
      { key: 'hot', name: '热销' },
      { key: 'new', name: '新品' },
      { key: 'sale', name: '特价' },
    ],
    activeCategory: 'all',
    products: [],
    cartCount: 0,
  },

  onLoad() {
    this.refreshList();
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 });
    }
    // 每次进入更新购物车角标
    this.setData({ cartCount: shopData.getCartCount() });
  },

  /**
   * 根据当前分类刷新商品列表
   */
  refreshList() {
    let list = shopData.getAllProducts();
    const cat = this.data.activeCategory;
    if (cat === 'hot') list = list.filter((p) => p.tags.includes('热销') || p.tags.includes('爆款'));
    if (cat === 'new') list = list.filter((p) => p.tags.includes('新品'));
    if (cat === 'sale') list = list.filter((p) => p.price < p.originPrice);

    // 注入展示字段
    list = list.map((p) => ({
      ...p,
      priceText: formatPrice(p.price),
      originPriceText: formatPrice(p.originPrice),
      discount: Math.round((p.price / p.originPrice) * 10) / 10 + '折',
    }));

    this.setData({ products: list });
  },

  onSwitchCategory(e) {
    const key = e.currentTarget.dataset.key;
    if (key === this.data.activeCategory) return;
    this.setData({ activeCategory: key }, () => this.refreshList());
  },

  /**
   * 进入详情页
   */
  onEnterDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/shop/detail/detail?id=${id}` });
  },

  /**
   * 直接加购（catchtap 避免触发卡片跳转）
   */
  onQuickAdd(e) {
    const id = e.currentTarget.dataset.id;
    shopData.addToCart(id, 1);
    // 仅更新角标字段，避免整页重渲染
    this.setData({ cartCount: shopData.getCartCount() });
    // 用 none 图标 + 短时长，避免连续点击时 success 图标动画叠加产生闪烁
    wx.showToast({ title: '已加入购物车', icon: 'none', duration: 800 });
  },

  /**
   * 跳转购物车
   */
  onGoCart() {
    wx.navigateTo({ url: '/pages/shop/cart/cart' });
  },
});
