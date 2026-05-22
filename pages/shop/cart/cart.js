/**
 * pages/shop/cart/cart.js —— 购物车
 * 知识点：
 *  1) 全选 / 单选切换
 *  2) 数量步进与商品移除
 *  3) 实时计算合计金额（computed by setData）
 */
const shopData = require('../shop-data.js');
const { formatPrice, toast } = require('../../../utils/util.js');

Page({
  data: {
    cart: [],         // 完整商品信息的购物车列表
    allChecked: false,
    totalCount: 0,
    totalPrice: '0.00',
  },

  onShow() {
    this.refresh();
  },

  /**
   * 重新计算购物车展示数据
   */
  refresh() {
    const cart = shopData.getCartWithProducts().map((item) => ({
      ...item,
      priceText: formatPrice(item.price),
      subtotalText: formatPrice(item.subtotal),
    }));

    const checkedItems = cart.filter((i) => i.checked);
    const totalCount = checkedItems.reduce((s, i) => s + i.count, 0);
    const totalPrice = checkedItems.reduce((s, i) => s + i.subtotal, 0);
    const allChecked = cart.length > 0 && checkedItems.length === cart.length;

    this.setData({
      cart,
      totalCount,
      totalPrice: formatPrice(totalPrice),
      allChecked,
    });
  },

  /**
   * 单个商品勾选切换
   */
  onToggleItem(e) {
    const id = e.currentTarget.dataset.id;
    shopData.toggleChecked(id);
    this.refresh();
  },

  /**
   * 全选切换
   */
  onToggleAll() {
    shopData.setAllChecked(!this.data.allChecked);
    this.refresh();
  },

  /**
   * 数量 -1
   */
  onMinus(e) {
    const id = e.currentTarget.dataset.id;
    const item = this.data.cart.find((i) => i.id === id);
    if (!item) return;
    if (item.count <= 1) {
      this.askRemove(id);
      return;
    }
    shopData.updateCount(id, item.count - 1);
    this.refresh();
  },

  /**
   * 数量 +1
   */
  onPlus(e) {
    const id = e.currentTarget.dataset.id;
    const item = this.data.cart.find((i) => i.id === id);
    if (!item) return;
    if (item.count >= 99) {
      toast('最多购买 99 件');
      return;
    }
    shopData.updateCount(id, item.count + 1);
    this.refresh();
  },

  /**
   * 询问是否移除
   */
  askRemove(id) {
    wx.showModal({
      title: '提示',
      content: '确定要从购物车移除这件商品吗？',
      confirmColor: '#ee0a24',
      success: (res) => {
        if (!res.confirm) return;
        shopData.removeItem(id);
        this.refresh();
      },
    });
  },

  /**
   * 长按 → 直接询问移除
   */
  onLongPressItem(e) {
    const id = e.currentTarget.dataset.id;
    this.askRemove(id);
  },

  /**
   * 进入详情
   */
  onItemTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/shop/detail/detail?id=${id}` });
  },

  /**
   * 去购物
   */
  onGoShopping() {
    wx.switchTab({ url: '/pages/shop/list/list' });
  },

  /**
   * 去结算
   */
  onCheckout() {
    if (this.data.totalCount === 0) {
      toast('请先勾选商品');
      return;
    }
    wx.navigateTo({ url: '/pages/shop/checkout/checkout' });
  },
});
