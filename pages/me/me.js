Page({
  onShow() {
    this.setData({ score: wx.getStorageSync('score') || 0 })
  }
})