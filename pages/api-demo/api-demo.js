/**
 * pages/api-demo/api-demo.js —— 常用 wx 平台 API 演示
 * 知识点：
 *  1) 界面交互：showToast / showLoading / showModal / showActionSheet
 *  2) 本地存储：setStorageSync / getStorageSync / removeStorageSync
 *  3) 网络请求：wx.request（注意 ProjectConfig 中需关闭 urlCheck，或在后台配置合法域名）
 *  4) 设备信息：getSystemInfoSync
 *  5) 剪贴板：setClipboardData / getClipboardData
 *  6) 振动反馈：vibrateShort / vibrateLong
 *  7) 媒体：chooseImage / previewImage
 */
const storage = require('../../utils/storage.js');
const { toast } = require('../../utils/util.js');

Page({
  data: {
    // 存储演示
    storageKey: 'demo_value',
    storageInput: '',
    storageValue: '',

    // 网络请求结果
    requestLoading: false,
    requestResult: '',

    // 设备信息
    deviceInfo: null,

    // 选中的图片
    images: [],
  },

  onLoad() {
    // 启动时同步读出已有缓存
    this.setData({
      storageValue: storage.get('demo_value', ''),
    });
  },

  /* ============ 1) 界面交互 ============ */

  onShowToast() {
    wx.showToast({ title: '操作成功', icon: 'success', duration: 1500 });
  },

  onShowLoading() {
    wx.showLoading({ title: '加载中...', mask: true });
    // 2 秒后关闭，模拟异步过程
    setTimeout(() => wx.hideLoading(), 1500);
  },

  onShowModal() {
    wx.showModal({
      title: '温馨提示',
      content: '这是一个 Modal 弹窗示例，确定后会输出日志',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          toast('你点击了确定');
        } else {
          toast('你取消了');
        }
      },
    });
  },

  onShowActionSheet() {
    wx.showActionSheet({
      itemList: ['🍎 苹果', '🍊 橘子', '🍇 葡萄'],
      success: (res) => {
        toast(`选择了第 ${res.tapIndex + 1} 项`);
      },
      fail: () => {},
    });
  },

  /* ============ 2) 本地存储 ============ */

  onStorageInput(e) {
    this.setData({ storageInput: e.detail.value });
  },

  onSaveStorage() {
    if (!this.data.storageInput) {
      toast('请输入内容');
      return;
    }
    storage.set('demo_value', this.data.storageInput);
    this.setData({
      storageValue: this.data.storageInput,
      storageInput: '',
    });
    toast('已保存到本地缓存');
  },

  onClearStorage() {
    storage.remove('demo_value');
    this.setData({ storageValue: '' });
    toast('已清除');
  },

  /* ============ 3) 网络请求 ============ */

  onRequest() {
    // 注意：实际项目需在后台配置合法域名；本地开发可在开发者工具勾选"不校验合法域名"
    this.setData({ requestLoading: true, requestResult: '' });
    wx.request({
      url: 'https://jsonplaceholder.typicode.com/todos/1',
      method: 'GET',
      success: (res) => {
        this.setData({
          requestResult: JSON.stringify(res.data, null, 2),
        });
      },
      fail: (err) => {
        this.setData({
          requestResult:
            '请求失败：' + (err && err.errMsg ? err.errMsg : '未知错误') +
            '\n（请在开发者工具勾选"不校验合法域名"）',
        });
      },
      complete: () => {
        this.setData({ requestLoading: false });
      },
    });
  },

  /* ============ 4) 设备信息 ============ */

  onGetDeviceInfo() {
    const info = wx.getSystemInfoSync();
    this.setData({
      deviceInfo: {
        平台: info.platform,
        系统: info.system,
        微信版本: info.version,
        基础库: info.SDKVersion,
        屏幕宽度: info.windowWidth + 'px',
        屏幕高度: info.windowHeight + 'px',
        像素比: info.pixelRatio,
      },
    });
  },

  /* ============ 5) 剪贴板 ============ */

  onCopy() {
    wx.setClipboardData({
      data: '微信小程序新手教学 - https://example.com',
      success: () => {
        // setClipboardData 内部会自动 toast，这里不需要再 toast
      },
    });
  },

  /* ============ 6) 振动反馈 ============ */

  onVibrate() {
    wx.vibrateShort({ type: 'medium' });
    toast('已触发短振动');
  },

  /* ============ 7) 选图 / 预览 ============ */

  onChooseImage() {
    wx.chooseMedia({
      count: 3,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const paths = res.tempFiles.map((f) => f.tempFilePath);
        this.setData({ images: paths });
      },
    });
  },

  onPreviewImage(e) {
    const current = e.currentTarget.dataset.url;
    wx.previewImage({
      current,
      urls: this.data.images,
    });
  },
});
