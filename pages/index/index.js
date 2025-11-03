import { getMonthCalendar } from '../../utils/calendar.js'
const todayKey = new Date().toISOString().slice(0, 10)

Page({
  data: {
    year: 0,
    month: 0,
    calendar: [],
    score: 0,
    signedToday: false,
    records: []
    
  },

  onShow() {
    this.loadScore()
    this.initCalendar()
    this.loadRecords()
  },

    /* 回到今天 */
    backToday() {
      this.initCalendar()          // 不传参即回当前年月
      wx.showToast({ title: '已回到今天', icon: 'none', duration: 500 })
    },

  /* 日历初始化（带跳转） */
  initCalendar(y = null, m = null) {
    const now = new Date()
    const year = y ?? now.getFullYear()
    const month = m ?? now.getMonth()
    const cal = getMonthCalendar(year, month)
    const signedMap = wx.getStorageSync('signedMap') || {}
    cal.forEach(w => w.forEach(d => {
      d.signed = !!signedMap[new Date(d.ts).toISOString().slice(0, 10)]
      d.isToday = new Date(d.ts).toISOString().slice(0, 10) === todayKey
    }))
    this.setData({
      calendar: cal,
      year,
      month: month + 1,
      signedToday: !!signedMap[todayKey]
    })
  },

  loadScore() {
    this.setData({ score: wx.getStorageSync('score') || 0 })
  },

  loadRecords() {
    const records = wx.getStorageSync('records') || []
    this.setData({ records: records.reverse() })
  },

  /* 月份切换 */
  prevMonth() {
    const d = new Date(this.data.year, this.data.month - 2, 1)
    this.initCalendar(d.getFullYear(), d.getMonth())
  },
  nextMonth() {
    const d = new Date(this.data.year, this.data.month, 1)
    this.initCalendar(d.getFullYear(), d.getMonth())
  },

  /* 年月选择器 */
  onPickerChange(e) {
    const [y, m] = e.detail.value.split('-').map(Number)
    this.initCalendar(y, m - 1)
  },

  /* 点击某日（仅做视觉反馈，可扩展） */
  onDayTap(e) {
    const ts = e.currentTarget.dataset.ts
    const dayStr = new Date(Number(ts)).toISOString().slice(0, 10)
    wx.showToast({ title: dayStr, icon: 'none' })
  },

  /* 签到（仅当天） */
  sign() {
    if (this.data.signedToday) return
    const signedMap = wx.getStorageSync('signedMap') || {}
    signedMap[todayKey] = true
    wx.setStorageSync('signedMap', signedMap)
    const score = (wx.getStorageSync('score') || 0) + 2
    wx.setStorageSync('score', score)
    wx.showToast({ title: '签到成功 +2分', icon: 'success' })
    this.initCalendar()
    this.loadScore()
  },

  /* 原打卡列表删除 */
  onDelete(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '提示',
      content: '确定删除？',
      success: res => {
        if (res.confirm) {
          const records = wx.getStorageSync('records').filter(r => r.id !== id)
          wx.setStorageSync('records', records)
          this.loadRecords()
        }
      }
    })
  }
})