# 微信小程序新手教学项目（wx-app-guide）

> 一个面向新人的"从零到一"微信小程序教学项目。  
> 既包含**逐知识点演示**，也包含两个**完整业务示例**（记事本 / 购物商城）。  
> 所有源码注释清晰，UI 现代美观，建议**边运行边对照源码学习**。

---

## ✨ 项目特点

- 🧱 **零依赖**：使用原生小程序框架，无需 npm 安装，开箱即用
- 📘 **三段式学习路径**：基础语法 → 平台 API → 完整业务示例
- 🛒 **完整业务流程**：购物商城涵盖 列表 → 详情 → 购物车 → 结算 全链路
- 📝 **真实可用功能**：记事本支持 增删改查 + 收藏 + 关键字搜索 + 本地持久化
- 🎨 **精心设计 UI**：渐变主色、卡片化布局、流畅交互、空状态/角标/浮动按钮
- 💬 **逐行注释**：每个文件顶部讲清"知识点"，行内注释说明"为什么这样写"

---

## 🚀 快速开始

### 1. 安装"微信开发者工具"

前往 [https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html) 下载安装。

### 2. 导入本项目

1. 打开微信开发者工具 → 「项目」→「导入项目」
2. 项目目录选择本仓库根目录 `wx-app-guide/`
3. AppID 选择「测试号」即可（项目内 `project.config.json` 默认使用 `touristappid`）

### 3. 运行

- 点击工具栏「编译」按钮即可看到模拟器运行效果
- 由于 `pages/api-demo/api-demo.js` 中的请求示例使用了公网 API，
  请在「详情 → 本地设置」中勾选 **"不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书"** 以便本地调试

---

## 📂 目录结构

```
wx-app-guide/
├── app.js                       # 全局逻辑（生命周期、globalData）
├── app.json                     # 全局配置（页面注册、tabBar、window）
├── app.wxss                     # 全局样式（CSS 变量、通用工具类）
├── project.config.json          # 项目配置
├── sitemap.json                 # 索引规则
│
├── custom-tab-bar/              # 自定义 tabBar（emoji 图标，免去图片资源）
│   ├── index.js / .wxml / .wxss / .json
│
├── components/                  # 通用自定义组件（页面拆分示例）
│   ├── card/                    #   通用卡片容器（演示 properties + slot）
│   └── counter/                 #   步进器（演示 properties + observer + triggerEvent）
│
├── pages/
│   ├── index/                   # 学习中心首页（教学导航 + 学习路径）
│   ├── basics/                  # 基础语法演示（数据绑定 / 事件 / 列表 / 条件 / 表单）
│   ├── api-demo/                # wx 平台 API 演示（UI 交互 / 存储 / 请求 / 设备 / 选图）
│   ├── about/                   # 关于页（知识点速查 + 链接 + 清空数据）
│   ├── notes/                   # 📝 完整示例 1：记事本
│   │   ├── list/                #   列表（搜索、收藏、删除、长按操作菜单）
│   │   └── edit/                #   编辑（新建/编辑同页面，标题/内容/收藏/字数限制）
│   └── shop/                    # 🛒 完整示例 2：购物商城
│       ├── shop-data.js         #   集中管理 mock 数据 + 购物车工具方法
│       ├── list/                #   商品列表（分类 Tab、加购、购物车浮标）
│       ├── detail/              #   商品详情（步进器、加购、立即购买）
│       ├── cart/                #   购物车（全选、单选、改数量、长按移除、合计）
│       └── checkout/            #   订单结算（地址、清单、支付方式、备注、金额明细）
│
└── utils/
    ├── util.js                  # 通用工具：日期格式化、防抖、价格、uid、toast
    └── storage.js               # wx.storage 同步封装（set/get/remove）
```

---

## 🧠 学习路径建议

### 第 1 步：理解小程序架构

打开 `app.js` / `app.json` / `app.wxss`，对照下面这张表：

| 文件类型 | 作用 | 类比 Web |
|---------|------|---------|
| `.js`   | 页面逻辑 | JavaScript |
| `.json` | 页面配置 | （无对应，用来配置标题、组件等） |
| `.wxml` | 页面结构 | HTML |
| `.wxss` | 页面样式 | CSS（多了 rpx 单位） |

**核心心智模型**：数据驱动视图。
你只能通过 `this.setData(obj)` 来更新视图，永远不要直接 `this.data.xxx = 123` 然后期望视图刷新。

### 第 2 步：跑一遍「基础语法」页面

打开 `pages/basics/`，依次理解 6 个章节：

1. **数据绑定 `{{}}`**：`{{nickname}}`、`{{age + 1}}`、`{{isVip ? 'VIP' : '普通'}}`
2. **事件绑定**：`bindtap`（冒泡）vs `catchtap`（阻止冒泡）
3. **列表渲染**：`wx:for="{{list}}" wx:key="id"`，`item` 是默认变量名
4. **条件渲染**：`wx:if`（销毁/重建节点） vs `hidden`（仅切换显示）
5. **表单输入**：`bindinput` 监听 `e.detail.value`
6. **setData 路径写法**：`this.setData({ 'user.profile.city': '北京' })`，避免整对象更新

### 第 3 步：跑一遍「wx 平台 API」页面

打开 `pages/api-demo/`，覆盖以下高频 API：

- 界面交互：`wx.showToast` / `wx.showLoading` / `wx.showModal` / `wx.showActionSheet`
- 本地存储：`wx.setStorageSync` / `wx.getStorageSync` / `wx.removeStorageSync`
- 网络请求：`wx.request`（注意配置合法域名）
- 设备信息：`wx.getSystemInfoSync`
- 剪贴板 / 振动：`wx.setClipboardData` / `wx.vibrateShort`
- 媒体：`wx.chooseMedia` / `wx.previewImage`

### 第 4 步：阅读 / 改造完整示例

#### 📝 记事本

入口：`pages/notes/list/list.js`

涉及综合能力：
- onShow 中刷新数据（编辑页返回时同步）
- 关键字搜索：在内存中 `filter`，避免不必要的存储读写
- 长按出菜单：`bindlongpress`
- 收藏排序：在 `loadNotes` 中按 `starred + updatedAt` 排序
- 模态确认 + Toast 提示组合

#### 🛒 购物商城

入口：`pages/shop/list/list.js`

涉及综合能力：
- 数据层 / 视图层分离：`pages/shop/shop-data.js` 集中处理商品 mock + 购物车工具
- 分类 Tab + 角标 + 浮动购物车按钮
- 步进器（数量 +/-）边界控制
- 全选 / 单选 / 移除 / 实时计算合计
- 满减、运费规则的"组合金额"计算
- 提交订单：showLoading 模拟异步 → 清空已结算商品 → 落本地"订单"

### 第 5 步：将"本地存储"替换为"真实接口"

把 `pages/notes/list/list.js` 中 `storage.get/set` 替换为：

```js
wx.request({
  url: 'https://your-api.com/notes',
  method: 'GET',
  success: (res) => this.setData({ notes: res.data }),
});
```

记得在小程序后台**配置合法域名**，否则真机会被拦截。

---

## 🛠 开发流程指导（推荐工作流）

```
1. 需求拆解
   ├── 列出页面：哪些 tabBar 页 / 哪些子页面
   └── 列出数据：哪些是全局 / 哪些是页面级

2. 项目初始化
   ├── 编辑 app.json：注册 pages、配置 tabBar、设置 window
   └── 编辑 app.wxss：定义全局 CSS 变量与基础样式

3. 单页面开发循环
   ├── 编辑 .json：页面级配置（标题、下拉刷新、组件）
   ├── 编辑 .wxml：先把结构搭出来，用占位数据
   ├── 编辑 .wxss：搭样式（注意使用 rpx）
   ├── 编辑 .js：补 data + 事件 + 生命周期
   └── 模拟器调试 + 真机预览

4. 联调与优化
   ├── 接入真实接口（替换 mock）
   ├── 添加 loading / toast / 错误兜底
   ├── 性能优化：避免大对象 setData、避免频繁 setData
   └── 体验优化：动画、骨架屏、空状态

5. 上线
   ├── 在小程序后台配置合法域名 / 业务域名
   ├── 开发者工具点击"上传"
   └── 在小程序后台「版本管理」中提交审核
```

---

## 🔑 知识点清单（可作为速查手册）

### 1. 应用 / 页面生命周期

```
App
├── onLaunch    ← 启动（仅一次，做初始化）
├── onShow      ← 切到前台
├── onHide      ← 切到后台
└── onError     ← 全局错误捕获

Page
├── onLoad      ← 接收路由参数（仅一次）
├── onShow      ← 每次显示（含返回）
├── onReady     ← 首次渲染完成（仅一次）
├── onHide
└── onUnload
```

### 2. 路由 API 对比

| API | 行为 | 是否能返回 |
|-----|------|-----------|
| `wx.navigateTo` | 入栈 | ✅ |
| `wx.redirectTo` | 替换当前页 | ❌ |
| `wx.switchTab`  | 切换 tabBar，关闭非 tab 页 | ❌ |
| `wx.reLaunch`   | 关闭所有页面 → 打开目标 | ❌ |
| `wx.navigateBack` | 返回上一页（或 N 页） | — |

### 3. 数据更新原则

```js
// ❌ 错误：不会触发视图更新
this.data.count = this.data.count + 1;

// ✅ 正确
this.setData({ count: this.data.count + 1 });

// ✅ 路径写法（局部更新对象）
this.setData({ 'user.profile.city': '北京' });

// ✅ 路径写法（更新数组项）
this.setData({ 'list[0].name': '新名字' });
```

### 4. rpx 与自适应

- `750rpx === 屏幕宽度`
- iPhone 6 屏幕宽 375px → `1rpx = 0.5px`
- 设计稿是 750px 宽时，**直接把 px 换成 rpx 即可**

### 5. 事件机制

```html
<!-- bindtap：冒泡到父元素 -->
<view bindtap="onParent">
  <button bindtap="onChild">点击会同时触发父和子</button>
</view>

<!-- catchtap：阻止冒泡 -->
<view bindtap="onParent">
  <button catchtap="onChild">只触发子，不触发父</button>
</view>
```

### 6. setData 性能要点

- 单次 `setData` 数据量上限 1MB
- 频繁 `setData` 会有性能开销
- 长列表更新时，使用**路径写法**只更新变化项
- 避免把"仅渲染层不需要的数据"写入 `data`（用普通变量保存即可）

### 7. 自定义 tabBar 要点

- `app.json` 中 `tabBar.custom = true`
- 项目根目录新建 `custom-tab-bar/index.{js,json,wxml,wxss}`
- 在每个 tabBar 页面 `onShow` 里手动同步 `selected`：
  ```js
  if (typeof this.getTabBar === 'function' && this.getTabBar()) {
    this.getTabBar().setData({ selected: 0 });
  }
  ```

### 8. 自定义组件（页面拆分）

当一个页面 wxml/wxss/js 越来越长，就该把可复用 / 独立的部分抽成组件。本项目示例：

```
components/
├── card/         # 通用卡片容器（演示 properties + 多 slot）
│   ├── card.js / .json / .wxml / .wxss
└── counter/      # 步进器（演示 properties + observer + triggerEvent）
    ├── counter.js / .json / .wxml / .wxss
```

**封装一个组件 = 4 个文件 + 4 个要点**：

| 要点 | 说明 | 示例位置 |
|---|---|---|
| `Component()` 注册 | 不是 Page，使用 `Component({...})` | `components/counter/counter.js` |
| `properties` 接收外部参数 | 类型 / 默认值 / observer | 同上 `properties.value.observer` |
| `triggerEvent` 派发事件 | 父页面通过 `bind:xxx` 接收 | 同上 `_emit` 方法 |
| `slot` 内容投射 | 默认 slot / 多 slot（需 `options.multipleSlots`） | `components/card/card.wxml` |

**使用组件 = 3 步**：

```jsonc
// 1) 在使用方 .json 中声明
{
  "usingComponents": {
    "g-card": "/components/card/card",
    "g-counter": "/components/counter/counter"
  }
}
```

```html
<!-- 2) 在 wxml 中使用，像普通标签一样 -->
<g-card title="标题" subtitle="副标题">
  <view>正文 (默认 slot)</view>
  <view slot="extra">右上角</view>
  <view slot="footer">底部</view>
</g-card>

<!-- 3) 监听组件派发的事件，e.detail 是 triggerEvent 的第二参数 -->
<g-counter value="{{qty}}" min="{{1}}" max="{{10}}" bind:change="onQtyChange" />
```

```js
// 页面 js
onQtyChange(e) {
  this.setData({ qty: e.detail.value });
}
```

**何时拆分组件？三个判断标准**：
1. **同一段 UI 在多处复用**（卡片头、空状态、按钮组…）
2. **逻辑相对独立**（步进器、星级、轮播指示器…）
3. **页面文件过长**（一般 wxml > 200 行就是信号）

**组件样式隔离要点**：
- 组件 wxss 默认不会影响外部，外部样式也进不来
- 如需父级覆盖样式，在组件 js 中声明 `externalClasses: ['ext-class']`，外部使用 `<g-counter ext-class="my-counter" />` 传入
- 全局 CSS 变量（在 `app.wxss` 的 `page` 上声明）**可以**穿透组件，组件直接用 `var(--primary)` 即可



---

## 🧪 数据存储 key 说明

本项目用到的本地缓存 key（在「关于」页可一键清除）：

| key | 用途 |
|-----|------|
| `notes_list`   | 记事本数据 |
| `shop_cart`    | 购物车 |
| `shop_orders`  | 订单（演示） |
| `demo_value`   | API 演示页的存储示例 |
| `userInfo`     | 用户信息（预留） |

---

## ❓ 常见问题（FAQ）

**Q1：编译时报"页面未注册"？**  
A：检查 `app.json` 的 `pages` 数组，新增页面必须把路径加进去。

**Q2：tabBar 没有显示？**  
A：自定义 tabBar 必须有 `custom-tab-bar` 目录；同时 `app.json` 的 `tabBar.list` 中 `pagePath` 必须是已注册的页面。

**Q3：wx.request 报"不在以下 request 合法域名列表中"？**  
A：在开发者工具「详情」→「本地设置」中勾选「不校验合法域名…」，或在小程序后台正式配置合法域名。

**Q4：真机预览样式与模拟器不一致？**  
A：多机型测试 + 注意 `env(safe-area-inset-bottom)` 安全区适配。

**Q5：`this.setData` 后立刻读 `this.data` 拿到旧值？**  
A：`setData` 是异步的，**在回调里**操作，或使用 `setData(obj, callback)` 第二个参数。

---

## 📚 推荐阅读

- [小程序开发文档（官方）](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [小程序设计指南](https://developers.weixin.qq.com/miniprogram/design/)
- [Awesome WeChat MiniProgram](https://github.com/justjavac/awesome-wechat-weapp)

---

## 📄 License

MIT — 随意使用、修改、用于学习与商业项目。

如果这个项目帮到了你，欢迎右上角分享给身边正在入门小程序开发的朋友 🌟
