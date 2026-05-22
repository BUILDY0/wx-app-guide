/**
 * app.js —— 小程序的全局入口
 * 知识点：
 *  1) App() 是小程序生命周期的入口，整个小程序只会有一个 App 实例
 *  2) globalData 用于存放全局共享数据，所有页面都可以通过 getApp() 访问
 *  3) onLaunch 在小程序启动时执行（仅一次），适合做初始化、读取本地缓存
 *  4) onShow 切到前台时执行，onHide 切到后台时执行
 */
App({
  // 全局共享数据
  globalData: {
    appName: '小程序新手教学',
    version: '1.0.0',
    // 主题色（被各个页面统一使用，便于换肤）
    themeColor: '#4f8cff',
    // 用户信息（本地登录态示例）
    userInfo: null,
  },

  /**
   * 小程序启动时执行：做一次性的初始化工作
   */
  onLaunch() {
    // 读取本地缓存中的用户信息，模拟"自动登录"
    try {
      const userInfo = wx.getStorageSync('userInfo');
      if (userInfo) {
        this.globalData.userInfo = userInfo;
      }
    } catch (e) {
      console.error('[app] 读取本地缓存失败', e);
    }

    // 打印基础环境信息，便于新手调试
    const sysInfo = wx.getSystemInfoSync();
    console.log('[app] 启动环境', {
      平台: sysInfo.platform,
      系统: sysInfo.system,
      微信版本: sysInfo.version,
      基础库: sysInfo.SDKVersion,
    });
  },

  /**
   * 显示在前台
   */
  onShow() {
    console.log('[app] onShow');
  },

  /**
   * 隐藏到后台
   */
  onHide() {
    console.log('[app] onHide');
  },

  /**
   * 全局错误捕获，便于统一上报
   * @param {string} err 错误信息
   */
  onError(err) {
    console.error('[app] 捕获全局错误', err);
  },
});
