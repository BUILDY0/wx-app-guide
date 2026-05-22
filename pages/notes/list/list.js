/**
 * pages/notes/list/list.js —— 记事本列表
 * 综合知识点：
 *  1) 本地存储读取/写入
 *  2) 列表渲染、关键字搜索
 *  3) 滑动手势（这里通过自定义按钮模拟："收藏 / 删除"）
 *  4) 下拉刷新（onPullDownRefresh）
 *  5) onShow 中刷新数据（从编辑页返回时数据可能更新）
 */
const storage = require('../../../utils/storage.js');
const { formatDate, toast } = require('../../../utils/util.js');

// 缓存 key 集中管理，便于维护
const STORAGE_KEY = 'notes_list';

Page({
  data: {
    keyword: '',
    notes: [],         // 完整列表
    filteredNotes: [], // 搜索过滤后的列表
    activeId: '',      // 当前展开操作菜单的 note id
  },

  onLoad() {
    this.loadNotes();
  },

  /**
   * 每次显示页面都重新加载（编辑/新建页返回时同步最新数据）
   */
  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 });
    }
    this.loadNotes();
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh() {
    this.loadNotes();
    setTimeout(() => wx.stopPullDownRefresh(), 400);
  },

  /**
   * 从本地缓存加载笔记
   */
  loadNotes() {
    const list = storage.get(STORAGE_KEY, []);
    // 收藏在前，按更新时间倒序
    list.sort((a, b) => {
      if (a.starred !== b.starred) return a.starred ? -1 : 1;
      return b.updatedAt - a.updatedAt;
    });
    this.setData({ notes: list }, () => {
      this.applyFilter();
    });
  },

  /**
   * 应用搜索关键字过滤
   */
  applyFilter() {
    const kw = this.data.keyword.trim().toLowerCase();
    let filtered = this.data.notes;
    if (kw) {
      filtered = this.data.notes.filter(
        (n) =>
          (n.title || '').toLowerCase().includes(kw) ||
          (n.content || '').toLowerCase().includes(kw)
      );
    }
    // 注入展示用字段
    filtered = filtered.map((n) => ({
      ...n,
      timeText: formatDate(n.updatedAt, 'MM-DD HH:mm'),
      preview: (n.content || '').slice(0, 60),
    }));
    this.setData({ filteredNotes: filtered });
  },

  /**
   * 搜索框输入
   */
  onSearchInput(e) {
    this.setData({ keyword: e.detail.value }, () => this.applyFilter());
  },

  /**
   * 清空搜索
   */
  onClearSearch() {
    this.setData({ keyword: '' }, () => this.applyFilter());
  },

  /**
   * 点击进入编辑（带 id 表示编辑现有）
   */
  onEdit(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/notes/edit/edit?id=${id}` });
  },

  /**
   * 新建笔记
   */
  onCreate() {
    wx.navigateTo({ url: '/pages/notes/edit/edit' });
  },

  /**
   * 长按 note：显示操作菜单
   */
  onLongPress(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({ activeId: this.data.activeId === id ? '' : id });
  },

  /**
   * 收藏/取消收藏
   */
  onToggleStar(e) {
    const id = e.currentTarget.dataset.id;
    const list = storage.get(STORAGE_KEY, []);
    const idx = list.findIndex((n) => n.id === id);
    if (idx === -1) return;
    list[idx].starred = !list[idx].starred;
    list[idx].updatedAt = Date.now();
    storage.set(STORAGE_KEY, list);
    this.setData({ activeId: '' });
    this.loadNotes();
    toast(list[idx].starred ? '已收藏' : '已取消收藏');
  },

  /**
   * 删除笔记
   */
  onDelete(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '确认删除',
      content: '删除后不可恢复，确定要删除这条笔记吗？',
      confirmColor: '#ee0a24',
      success: (res) => {
        if (!res.confirm) return;
        const list = storage.get(STORAGE_KEY, []).filter((n) => n.id !== id);
        storage.set(STORAGE_KEY, list);
        this.setData({ activeId: '' });
        this.loadNotes();
        toast('已删除');
      },
    });
  },

  /**
   * 点击空白处收起操作菜单
   */
  onCloseMenu() {
    if (this.data.activeId) {
      this.setData({ activeId: '' });
    }
  },
});
