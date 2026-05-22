/**
 * pages/shop/shop-data.js —— 商城示例的本地 mock 数据 & 购物车工具
 * 知识点：
 *  1) 数据与页面解耦：mock 数据集中管理，便于切换为真实接口
 *  2) 购物车存储在本地缓存（key='shop_cart'），结构：[{ id, count }]
 */
const storage = require('../../utils/storage.js');

const CART_KEY = 'shop_cart';

// 商品 mock 数据。封面用 emoji 渲染，避免依赖图床 / 网络
const PRODUCTS = [
  {
    id: 'p001',
    name: '蓝山手冲咖啡豆',
    desc: '云南小粒 · 中度烘焙，250g 装',
    cover: '☕',
    bg: '#fde6c2',
    price: 88.0,
    originPrice: 128.0,
    sales: 1280,
    tags: ['新品', '包邮'],
    detail: '精选云南高海拔产区的阿拉比卡咖啡豆，中度烘焙，带有焦糖与坚果香气。',
  },
  {
    id: 'p002',
    name: '宇治抹茶拿铁粉',
    desc: '日式风味 · 速溶 200g',
    cover: '🍵',
    bg: '#dff5d6',
    price: 49.9,
    originPrice: 69.9,
    sales: 860,
    tags: ['热销'],
    detail: '原料来自日本宇治抹茶粉，搭配奶粉调配，热水即冲，回味甘醇。',
  },
  {
    id: 'p003',
    name: '法式可颂面包',
    desc: '黄油酥脆 · 4 个装',
    cover: '🥐',
    bg: '#ffeacc',
    price: 32.0,
    originPrice: 38.0,
    sales: 542,
    tags: ['现做'],
    detail: '法国进口黄油，纯手工层层折叠，烘焙至金黄酥脆，外酥内软。',
  },
  {
    id: 'p004',
    name: '草莓奶油蛋糕',
    desc: '6 寸 · 鲜奶油慕斯',
    cover: '🍰',
    bg: '#ffd6e0',
    price: 138.0,
    originPrice: 168.0,
    sales: 318,
    tags: ['限时'],
    detail: '当季新鲜草莓与法国进口动物奶油，低糖配方，适合分享。',
  },
  {
    id: 'p005',
    name: '冰美式咖啡',
    desc: '大杯 · 双倍意式浓缩',
    cover: '🧋',
    bg: '#d6e6ff',
    price: 18.0,
    originPrice: 22.0,
    sales: 2034,
    tags: ['爆款'],
    detail: '采用拼配豆萃取双倍 espresso，加入冰水稀释，清爽提神。',
  },
  {
    id: 'p006',
    name: '黑森林巧克力',
    desc: '70% 可可 · 100g',
    cover: '🍫',
    bg: '#e8d8c8',
    price: 26.0,
    originPrice: 32.0,
    sales: 1490,
    tags: ['热销'],
    detail: '采用比利时进口可可豆，70% 高浓度可可含量，醇厚不甜腻。',
  },
];

/* =================== 商品 =================== */
function getAllProducts() {
  return PRODUCTS.slice();
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

/* =================== 购物车 =================== */

/**
 * 获取购物车原始数据 [{ id, count }]
 */
function getCart() {
  return storage.get(CART_KEY, []);
}

/**
 * 保存购物车
 */
function saveCart(list) {
  storage.set(CART_KEY, list);
}

/**
 * 添加商品到购物车（已存在则数量 +1）
 */
function addToCart(productId, count = 1) {
  const list = getCart();
  const item = list.find((i) => i.id === productId);
  if (item) {
    item.count += count;
  } else {
    list.push({ id: productId, count, checked: true });
  }
  saveCart(list);
  return list;
}

/**
 * 修改某个商品的数量；count 为 0 时移除
 */
function updateCount(productId, count) {
  let list = getCart();
  if (count <= 0) {
    list = list.filter((i) => i.id !== productId);
  } else {
    const item = list.find((i) => i.id === productId);
    if (item) item.count = count;
  }
  saveCart(list);
  return list;
}

/**
 * 切换某个商品的勾选状态
 */
function toggleChecked(productId) {
  const list = getCart();
  const item = list.find((i) => i.id === productId);
  if (item) item.checked = !item.checked;
  saveCart(list);
  return list;
}

/**
 * 全选 / 全不选
 */
function setAllChecked(checked) {
  const list = getCart().map((i) => ({ ...i, checked }));
  saveCart(list);
  return list;
}

/**
 * 删除某个商品
 */
function removeItem(productId) {
  const list = getCart().filter((i) => i.id !== productId);
  saveCart(list);
  return list;
}

/**
 * 清空购物车
 */
function clearCart() {
  saveCart([]);
}

/**
 * 获取带商品详情的完整购物车
 */
function getCartWithProducts() {
  const cart = getCart();
  return cart
    .map((c) => {
      const product = getProductById(c.id);
      if (!product) return null;
      return {
        ...product,
        count: c.count,
        checked: c.checked !== false,
        subtotal: +(product.price * c.count).toFixed(2),
      };
    })
    .filter(Boolean);
}

/**
 * 计算购物车的总数量（用于角标）
 */
function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.count, 0);
}

module.exports = {
  getAllProducts,
  getProductById,
  getCart,
  getCartWithProducts,
  getCartCount,
  addToCart,
  updateCount,
  toggleChecked,
  setAllChecked,
  removeItem,
  clearCart,
};
