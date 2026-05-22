/**
 * components/counter/counter.js —— 步进器组件
 * 知识点：
 *  1) properties：
 *     - value：受控值（外部传入）
 *     - min/max/step：边界与步长
 *  2) observer：监听 properties 变化，把外部 value 同步到内部 _value
 *  3) triggerEvent：向外派发自定义事件，父页面通过 bind:change 接收
 *  4) externalClasses：允许父级传入 class 覆盖内部样式（更强的可定制性）
 */
Component({
  // 允许外部传入自定义 class（注意：组件 wxss 不能用 :host，这是替代方案）
  externalClasses: ['ext-class'],

  properties: {
    value: {
      type: Number,
      value: 1,
      // 当外部 value 变化时同步到内部
      observer(newVal) {
        this.setData({ _value: this._clamp(newVal) });
      },
    },
    min: {
      type: Number,
      value: 1,
    },
    max: {
      type: Number,
      value: 99,
    },
    step: {
      type: Number,
      value: 1,
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    _value: 1, // 组件内部维护的当前值（带下划线表示"私有"）
  },

  /**
   * 组件生命周期：attached 表示已被插入到页面节点树
   */
  lifetimes: {
    attached() {
      // 初始化时把 properties.value 同步到 _value
      this.setData({ _value: this._clamp(this.data.value) });
    },
  },

  methods: {
    /**
     * 裁剪到 [min, max] 区间
     * @param {number} n
     */
    _clamp(n) {
      const { min, max } = this.data;
      if (n < min) return min;
      if (n > max) return max;
      return n;
    },

    /**
     * 改变值并对外派发 change 事件
     * @param {number} next 新值
     */
    _emit(next) {
      const v = this._clamp(next);
      this.setData({ _value: v });
      // 第一个参数是事件名，第二个是 detail
      this.triggerEvent('change', { value: v });
    },

    onMinus() {
      if (this.data.disabled) return;
      this._emit(this.data._value - this.data.step);
    },

    onPlus() {
      if (this.data.disabled) return;
      this._emit(this.data._value + this.data.step);
    },
  },
});
