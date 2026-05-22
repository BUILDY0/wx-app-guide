/**
 * pages/notes/edit/edit.js —— 笔记编辑/新建
 * 知识点：
 *  1) onLoad 接收页面参数 options（来自 query string）
 *  2) wx.setNavigationBarTitle 动态修改标题
 *  3) input/textarea 数据双向绑定（这里手写 onInput 实现）
 *  4) wx.showModal 二次确认离开
 *  5) wx.navigateBack 返回上一页
 */
const storage = require('../../../utils/storage.js');
const { uid, toast } = require('../../../utils/util.js');

const STORAGE_KEY = 'notes_list';
const TITLE_MAX = 30;
const CONTENT_MAX = 1000;

Page({
  data: {
    id: '',
    title: '',
    content: '',
    starred: false,

    titleMax: TITLE_MAX,
    contentMax: CONTENT_MAX,
    isEdit: false, // 是否为编辑模式
    dirty: false,  // 是否有未保存修改
  },

  onLoad(options) {
    if (options && options.id) {
      const list = storage.get(STORAGE_KEY, []);
      const note = list.find((n) => n.id === options.id);
      if (note) {
        this.setData({
          id: note.id,
          title: note.title,
          content: note.content,
          starred: !!note.starred,
          isEdit: true,
        });
        wx.setNavigationBarTitle({ title: '编辑笔记' });
      }
    } else {
      wx.setNavigationBarTitle({ title: '新建笔记' });
    }
  },

  onTitleInput(e) {
    this.setData({ title: e.detail.value, dirty: true });
  },

  onContentInput(e) {
    this.setData({ content: e.detail.value, dirty: true });
  },

  /**
   * 切换收藏状态
   */
  onToggleStar() {
    this.setData({ starred: !this.data.starred, dirty: true });
  },

  /**
   * 保存笔记
   */
  onSave() {
    const title = this.data.title.trim();
    const content = this.data.content.trim();

    if (!title && !content) {
      toast('标题和内容不能都为空');
      return;
    }

    const list = storage.get(STORAGE_KEY, []);
    const now = Date.now();

    if (this.data.isEdit) {
      // 更新已有笔记
      const idx = list.findIndex((n) => n.id === this.data.id);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          title,
          content,
          starred: this.data.starred,
          updatedAt: now,
        };
      }
    } else {
      // 新增笔记
      list.unshift({
        id: uid(),
        title,
        content,
        starred: this.data.starred,
        createdAt: now,
        updatedAt: now,
      });
    }

    storage.set(STORAGE_KEY, list);
    this.setData({ dirty: false });
    toast('保存成功', 'success');
    setTimeout(() => wx.navigateBack(), 600);
  },

  /**
   * 顶部返回时如有未保存修改，提示二次确认
   * 注意：onUnload 会在 navigateBack 时被触发，但拦截需要使用 onBackPress（小程序无该 API），
   * 因此我们通过自定义"返回按钮"来拦截，原系统返回不拦截以避免体验问题。
   */
  onCancel() {
    if (!this.data.dirty) {
      wx.navigateBack();
      return;
    }
    wx.showModal({
      title: '放弃编辑？',
      content: '当前修改尚未保存，确认离开？',
      confirmText: '放弃',
      confirmColor: '#ee0a24',
      cancelText: '继续编辑',
      success: (res) => {
        if (res.confirm) wx.navigateBack();
      },
    });
  },
});
