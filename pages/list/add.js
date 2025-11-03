Page({
  data: { text: '' },

  onTextInput(e) {
    this.setData({ text: e.detail.value })
  },

  save() {
    if (!this.data.text.trim()) {
      wx.showToast({ title: '请输入文字', icon: 'none' })
      return
    }
    const records = wx.getStorageSync('records') || []
    records.push({
      id: Date.now(),
      date: new Date().toLocaleString('zh-CN'),
      text: this.data.text
      // 没有 imgPath 字段
    })
    wx.setStorageSync('records', records)
    wx.navigateBack()
  }
})