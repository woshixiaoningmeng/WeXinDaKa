/**
 * 返回当月日历二维数组
 * 每个元素：{date: 11, ts: 时间戳, signed: bool}
 */
function getMonthCalendar(year = null, month = null) {
  const now = new Date()
  year = year ?? now.getFullYear()
  month = month ?? now.getMonth()      // 0 基
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const startTs = firstDay.setDate(1 - firstDay.getDay()) // 周日开始
  const arr = []
  for (let i = 0; i < 42; i++) {        // 6 行 × 7 列
    const d = new Date(startTs + i * 864e5)
    arr.push({
      date: d.getDate(),
      ts: d.setHours(0, 0, 0, 0),
      signed: false
    })
  }
  return chunk(arr, 7)
}
function chunk(arr, size) {
  const res = []
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size))
  return res
}
module.exports = { getMonthCalendar }