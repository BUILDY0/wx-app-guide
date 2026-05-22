/**
 * pages/about/about.js —— 关于页
 * 知识点：
 *  1) wx.setClipboardData
 *  2) wx.showActionSheet
 *  3) onShareAppMessage
 */
const { toast } = require('../../utils/util.js');
const app = getApp();

Page({
  data: {
    appName: '',
    version: '',
    knowledge: [
      { title: '小程序四大文件', desc: '.js 逻辑 / .json 配置 / .wxml 模板 / .wxss 样式' },
      { title: '页面生命周期', desc: 'onLoad → onShow → onReady → onHide → onUnload' },
      { title: '应用生命周期', desc: 'onLaunch → onShow → onHide → onError' },
      { title: '数据驱动视图', desc: 'setData 触发渲染层更新；尽量局部更新提升性能' },
      { title: '路由 API', desc: 'navigateTo / redirectTo / switchTab / reLaunch / navigateBack' },
      { title: '常用 wx API', desc: 'request / storage / getSystemInfo / chooseMedia / showToast' },
      { title: 'rpx 自适应', desc: '750rpx 等于屏幕宽度，跨机型尺寸一致' },
      { title: '事件机制', desc: 'bind 冒泡 / catch 阻止冒泡 / capture 捕获阶段' },
    ],
  },

  onLoad() {
    this.setData({
      appName: app.globalData.appName,
      version: app.globalData.version,
    });
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 });
    }
  },

  onCopyDocLink() {
    wx.setClipboardData({
      data: 'https://developers.weixin.qq.com/miniprogram/dev/framework/',
      success: () => toast('文档地址已复制'),
    });
  },

  onClearStorage() {
    wx.showModal({
      title: '清除示例数据',
      content: '将清空记事本、购物车、订单等本地数据，是否继续？',
      confirmColor: '#ee0a24',
      success: (res) => {
        if (!res.confirm) return;
        wx.removeStorageSync('notes_list');
        wx.removeStorageSync('shop_cart');
        wx.removeStorageSync('shop_orders');
        wx.removeStorageSync('demo_value');
        toast('已清除');
      },
    });
  },

  onShareAppMessage() {
    return {
      title: '微信小程序新手教学项目',
      path: '/pages/index/index',
    };
  },
});
