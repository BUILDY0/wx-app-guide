/**
 * components/card/card.js —— 通用 Card 容器组件
 * 知识点：
 *  1) Component() 与 Page() 不同，自定义组件必须用 Component 注册
 *  2) properties：父页面传入的"参数"，相当于 Vue 的 props / React 的 props
 *  3) data：组件内部状态
 *  4) options.multipleSlots：开启多 slot 模式（具名 slot）
 */
Component({
  // 开启多 slot
  options: {
    multipleSlots: true,
  },

  // 接收外部参数
  properties: {
    // 标题
    title: {
      type: String,
      value: '',
    },
    // 副标题
    subtitle: {
      type: String,
      value: '',
    },
    // 是否使用紧凑模式（去除上下内边距）
    compact: {
      type: Boolean,
      value: false,
    },
  },

  data: {},

  methods: {},
});
