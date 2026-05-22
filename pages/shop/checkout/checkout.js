/**
 * pages/shop/checkout/checkout.js —— 订单确认 / 结算
 * 知识点：
 *  1) 订单详情计算（小计 + 运费 + 优惠 = 实付）
 *  2) 选择支付方式（单选）
 *  3) 提交订单：showLoading 模拟下单 → 清空购物车 → 跳回首页
 */
const shopData = require('../shop-data.js');
const { formatPrice, toast, uid } = require('../../../utils/util.js');

Page({
  data: {
    items: [],
    address: {
      name: '示例收货人',
      phone: '138****8888',
      detail: '广东省深圳市南山区科兴科学园 A 栋',
    },
    payments: [
      { key: 'wechat', name: '微信支付', icon: '💚', desc: '推荐使用' },
      { key: 'balance', name: '余额支付', icon: '💰', desc: '余额 ¥99.00' },
      { key: 'cod', name: '货到付款', icon: '📦', desc: '送达后支付' },
    ],
    payment: 'wechat',
    remark: '',
    subtotal: '0.00',
    freight: '0.00',
    discount: '0.00',
    payAmount: '0.00',
    submitting: false,
  },

  onLoad() {
    this.calc();
  },

  /**
   * 计算订单金额
   */
  calc() {
    // 仅结算"已勾选"的商品
    const checked = shopData.getCartWithProducts().filter((i) => i.checked);
    const items = checked.map((i) => ({
      ...i,
      priceText: formatPrice(i.price),
      subtotalText: formatPrice(i.subtotal),
    }));

    const subtotal = items.reduce((s, i) => s + i.subtotal, 0);
    // 满 100 包邮，否则 8 元运费
    const freight = subtotal >= 100 ? 0 : (items.length > 0 ? 8 : 0);
    // 满 200 减 20
    const discount = subtotal >= 200 ? 20 : 0;
    const payAmount = Math.max(0, subtotal + freight - discount);

    this.setData({
      items,
      subtotal: formatPrice(subtotal),
      freight: formatPrice(freight),
      discount: formatPrice(discount),
      payAmount: formatPrice(payAmount),
    });
  },

  onPickPayment(e) {
    this.setData({ payment: e.currentTarget.dataset.key });
  },

  onRemarkInput(e) {
    this.setData({ remark: e.detail.value });
  },

  /**
   * 提交订单（模拟）
   */
  onSubmit() {
    if (this.data.items.length === 0) {
      toast('没有可结算的商品');
      return;
    }
    if (this.data.submitting) return;

    this.setData({ submitting: true });
    wx.showLoading({ title: '提交中...', mask: true });

    // 模拟网络请求 1.2s
    setTimeout(() => {
      wx.hideLoading();
      this.setData({ submitting: false });

      // 1) 移除购物车中"已结算"的商品
      const ids = this.data.items.map((i) => i.id);
      ids.forEach((id) => shopData.removeItem(id));

      // 2) 保存订单到本地（演示用）
      const orders = wx.getStorageSync('shop_orders') || [];
      orders.unshift({
        id: 'O' + uid().toUpperCase(),
        items: this.data.items,
        amount: this.data.payAmount,
        payment: this.data.payment,
        remark: this.data.remark,
        createdAt: Date.now(),
      });
      wx.setStorageSync('shop_orders', orders);

      // 3) 提示成功
      wx.showModal({
        title: '🎉 下单成功',
        content: `订单金额 ¥${this.data.payAmount}\n（这是演示订单，未真实支付）`,
        showCancel: false,
        confirmText: '好的',
        success: () => {
          // 回到商城首页
          wx.switchTab({ url: '/pages/shop/list/list' });
        },
      });
    }, 1200);
  },
});
