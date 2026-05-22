/**
 * pages/index/index.js —— 学习中心首页
 * 知识点：
 *  1) Page() 注册一个页面
 *  2) data 是页面初始数据，渲染层（wxml）通过 {{}} 双大括号取值
 *  3) 页面跳转：wx.navigateTo / wx.switchTab / wx.redirectTo / wx.reLaunch 区别要分清
 */
const app = getApp();

Page({
  /**
   * 页面的初始数据
   */
  data: {
    appName: '',
    version: '',
    // 学习模块卡片配置
    modules: [
      {
        title: '基础语法',
        desc: '数据绑定 / 事件 / 列表渲染 / 条件渲染',
        icon: '🧩',
        color: '#4f8cff',
        path: '/pages/basics/basics',
      },
      {
        title: 'wx 平台 API',
        desc: '网络请求 / 缓存 / 设备 / UI 交互',
        icon: '⚡',
        color: '#07c160',
        path: '/pages/api-demo/api-demo',
      },
    ],
    // 完整示例配置
    examples: [
      {
        title: '记事本',
        desc: '增删改查 + 本地存储 + 搜索 + 收藏',
        icon: '📝',
        color: '#ff976a',
        path: '/pages/notes/list/list',
        type: 'tab',
      },
      {
        title: '购物商城',
        desc: '商品列表 + 详情 + 购物车 + 结算',
        icon: '🛒',
        color: '#ee0a24',
        path: '/pages/shop/list/list',
        type: 'tab',
      },
    ],
    // 学习路径步骤
    steps: [
      { step: 1, text: '了解小程序目录结构与四大文件（js/json/wxml/wxss）' },
      { step: 2, text: '掌握数据绑定与常用事件（tap/input/change）' },
      { step: 3, text: '熟悉常用 wx API（请求、存储、UI、设备）' },
      { step: 4, text: '动手实现完整功能（记事本 / 购物车结算）' },
      { step: 5, text: '阅读 README 中的开发流程指引并部署上线' },
    ],
  },

  /**
   * 生命周期：页面加载时执行（仅一次）
   */
  onLoad() {
    this.setData({
      appName: app.globalData.appName,
      version: app.globalData.version,
    });
  },

  /**
   * 自定义 tabBar 时，需要在 onShow 中同步选中态
   */
  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 });
    }
  },

  /**
   * 进入学习模块（同栈跳转）
   */
  onEnterModule(e) {
    const path = e.currentTarget.dataset.path;
    wx.navigateTo({ url: path });
  },

  /**
   * 进入完整示例（tab 跳转）
   */
  onEnterExample(e) {
    const { path, type } = e.currentTarget.dataset;
    if (type === 'tab') {
      wx.switchTab({ url: path });
    } else {
      wx.navigateTo({ url: path });
    }
  },

  /**
   * 配置分享给好友
   * 知识点：onShareAppMessage 必须返回对象才会启用右上角"转发"
   */
  onShareAppMessage() {
    return {
      title: '微信小程序新手教学，从零到一带你飞',
      path: '/pages/index/index',
    };
  },
});
