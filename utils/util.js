/**
 * utils/util.js —— 通用工具函数
 * 知识点：
 *  1) module.exports 用于导出（CommonJS 规范，小程序原生支持）
 *  2) 在页面中通过 require('../../utils/util.js') 引入
 */

/**
 * 格式化日期
 * @param {Date|number} date 日期对象或时间戳
 * @param {string} fmt 格式，例如 'YYYY-MM-DD HH:mm'
 * @returns {string}
 */
function formatDate(date, fmt = 'YYYY-MM-DD HH:mm') {
  const d = new Date(date);
  const pad = (n) => (n < 10 ? '0' + n : '' + n);
  return fmt
    .replace('YYYY', d.getFullYear())
    .replace('MM', pad(d.getMonth() + 1))
    .replace('DD', pad(d.getDate()))
    .replace('HH', pad(d.getHours()))
    .replace('mm', pad(d.getMinutes()))
    .replace('ss', pad(d.getSeconds()));
}

/**
 * 简易防抖：在 wait 毫秒内重复触发只执行最后一次
 * @param {Function} fn 要防抖的函数
 * @param {number} wait 等待毫秒
 */
function debounce(fn, wait = 300) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, wait);
  };
}

/**
 * 金额格式化为两位小数
 * @param {number} n
 * @returns {string}
 */
function formatPrice(n) {
  return (Number(n) || 0).toFixed(2);
}

/**
 * 生成唯一 id（仅用于本地数据示例，不保证全局唯一性）
 */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/**
 * 简单的 toast 封装
 * @param {string} title
 * @param {'success'|'error'|'none'} icon
 */
function toast(title, icon = 'none') {
  wx.showToast({ title, icon, duration: 1500 });
}

module.exports = {
  formatDate,
  debounce,
  formatPrice,
  uid,
  toast,
};
