/**
 * pages/basics/basics.js —— 基础语法演示
 * 知识点覆盖：
 *  1) 数据绑定 {{}}：单向、表达式、三元运算
 *  2) 事件绑定 bindtap / bindinput / catchtap（阻止冒泡）
 *  3) 列表渲染 wx:for + wx:key
 *  4) 条件渲染 wx:if / hidden 区别
 *  5) setData 局部更新 + 路径写法（如 'list[0].name'）
 *  6) 双向绑定 model:value（基础库 2.9.3+）
 */
const { toast } = require('../../utils/util.js');

Page({
  data: {
    // 1) 数据绑定示例
    nickname: '小明',
    age: 18,
    isVip: true,

    // 2) 事件示例：计数器
    counter: 0,

    // 3) 列表渲染
    todoList: [
      { id: 1, text: '阅读小程序文档', done: true },
      { id: 2, text: '完成第一个 Hello World', done: true },
      { id: 3, text: '动手做记事本示例', done: false },
      { id: 4, text: '完成购物车结算流程', done: false },
    ],

    // 4) 条件渲染
    tab: 'wxif', // wxif | hidden

    // 5) 输入框双向绑定
    inputText: '',

    // 6) setData 路径写法
    user: {
      profile: {
        name: '张三',
        city: '深圳',
      },
    },

    // 7) 自定义组件演示：受控的步进器值
    qty: 1,
  },

  /**
   * 修改昵称（演示 setData 简单更新），同时随机切换 isVip
   */
  onChangeName() {
    this.setData({
      nickname: this.data.nickname === '小明' ? '小红' : '小明',
      isVip: Math.random() < 0.5,
    });
  },

  /**
   * 计数器 +1
   */
  onAdd() {
    // 注意：setData 是异步的，下一行立即读 this.data.counter 不一定是新值
    this.setData({ counter: this.data.counter + 1 });
  },

  /**
   * 计数器 -1（同时演示 catchtap 阻止冒泡）
   */
  onSub(e) {
    // catchtap 已经阻止了冒泡，这里仅演示传参
    console.log('[basics] sub event', e.type);
    this.setData({ counter: this.data.counter - 1 });
  },

  /**
   * 切换 todo 完成状态
   * @param {object} e 事件对象，data-id 通过 dataset 获取
   */
  onToggleTodo(e) {
    const id = e.currentTarget.dataset.id;
    const list = this.data.todoList.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    );
    this.setData({ todoList: list });
  },

  /**
   * 切换 tab，演示条件渲染
   */
  onSwitchTab(e) {
    this.setData({ tab: e.currentTarget.dataset.key });
  },

  /**
   * 输入框 input 事件，e.detail.value 是当前值
   */
  onInputChange(e) {
    this.setData({ inputText: e.detail.value });
  },

  /**
   * 演示 setData 路径写法（对象局部更新）
   */
  onUpdateCity() {
    const cities = ['深圳', '北京', '上海', '杭州', '成都'];
    const next = cities[Math.floor(Math.random() * cities.length)];
    // 推荐：只更新需要变化的字段，避免整对象 setData 性能开销
    this.setData({ 'user.profile.city': next });
  },

  /**
   * 父级冒泡事件（用于演示 catchtap 是否阻止）
   */
  onParentTap() {
    toast('冒泡到了父级');
  },

  /**
   * 接收 g-counter 组件派发的 change 事件
   * 知识点：父页面通过 e.detail 拿到子组件 triggerEvent 的第二个参数
   * @param {object} e
   */
  onQtyChange(e) {
    this.setData({ qty: e.detail.value });
  },
});
