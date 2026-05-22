/**
 * custom-tab-bar —— 自定义 tabBar
 * 知识点：
 *  1) 在 app.json -> tabBar.custom = true 时，需要提供 custom-tab-bar 目录
 *  2) 入口固定为 custom-tab-bar/index 文件名
 *  3) 自定义 tabBar 是一个 Component，不是 Page
 *  4) 切换 tab 时使用 wx.switchTab(url)
 */
Component({
  data: {
    selected: 0,
    // 主题色与各个 tab 的图标（这里使用 emoji + 文字，避免引入图片资源）
    list: [
      { pagePath: '/pages/index/index', text: '学习', icon: '📘' },
      { pagePath: '/pages/notes/list/list', text: '记事本', icon: '📝' },
      { pagePath: '/pages/shop/list/list', text: '商城', icon: '🛒' },
      { pagePath: '/pages/about/about', text: '关于', icon: '👤' },
    ],
  },

  methods: {
    /**
     * 点击切换 tab
     * @param {object} e 事件对象，data-* 数据存放在 currentTarget.dataset
     */
    onSwitchTab(e) {
      const { path, index } = e.currentTarget.dataset;
      // setData 是更新视图的核心 API
      this.setData({ selected: index });
      wx.switchTab({ url: path });
    },
  },
});
