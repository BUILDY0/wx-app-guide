/**
 * utils/storage.js —— wx.storage 的 Promise 化封装
 * 知识点：
 *  1) wx.setStorage / wx.getStorage 是异步 API（通过 success/fail 回调）
 *  2) wx.setStorageSync / wx.getStorageSync 是对应的同步 API
 *  3) 单 key 上限 1MB，整个 storage 上限 10MB
 */

/**
 * 写入本地缓存
 * @param {string} key
 * @param {any} value
 */
function set(key, value) {
  try {
    wx.setStorageSync(key, value);
  } catch (e) {
    console.error('[storage] set 失败', key, e);
  }
}

/**
 * 读取本地缓存
 * @param {string} key
 * @param {any} defaultValue 当缓存不存在时返回
 */
function get(key, defaultValue = null) {
  try {
    const v = wx.getStorageSync(key);
    return v === '' || v === undefined ? defaultValue : v;
  } catch (e) {
    console.error('[storage] get 失败', key, e);
    return defaultValue;
  }
}

/**
 * 删除某项缓存
 */
function remove(key) {
  try {
    wx.removeStorageSync(key);
  } catch (e) {
    console.error('[storage] remove 失败', key, e);
  }
}

module.exports = { set, get, remove };
